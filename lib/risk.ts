import type { Repo, Workflow, RiskLevel, SecurityFinding } from '@/types'

const TRUSTED_ACTION_PREFIXES = ['actions/', 'github/', 'Unearthly-2004/']

export function daysSince(dateStr: string): number {
  return Math.floor(
    (Date.now() - new Date(dateStr).getTime()) / (1000 * 60 * 60 * 24)
  )
}

export function isThirdPartyAction(workflowPath: string): boolean {
  return !TRUSTED_ACTION_PREFIXES.some(prefix =>
    workflowPath.includes(prefix)
  )
}

export function scoreRepo(repo: Repo, workflows: Workflow[]): RiskLevel {
  const hasThirdPartyActions = workflows.some(w => isThirdPartyAction(w.path))
  const stale = daysSince(repo.updated_at) > 180
  const veryOld = daysSince(repo.updated_at) > 365
  const manyOpenIssues = repo.open_issues_count > 10
  const someOpenIssues = repo.open_issues_count > 5

  if (hasThirdPartyActions) return 'CRITICAL'
  if (!repo.private && stale) return 'HIGH'
  if (veryOld && someOpenIssues) return 'HIGH'
  if (manyOpenIssues && stale) return 'MEDIUM'
  if (repo.fork) return 'MEDIUM'
  if (!repo.private && someOpenIssues) return 'MEDIUM'
  if (repo.archived) return 'LOW'
  if (stale && !repo.private) return 'LOW'
  return 'SAFE'
}

export function calculateOverallRisk(repos: Array<{ risk: RiskLevel }>): number {
  if (repos.length === 0) return 0
  const weights: Record<RiskLevel, number> = {
    CRITICAL: 100,
    HIGH: 70,
    MEDIUM: 40,
    LOW: 15,
    SAFE: 0,
  }
  const total = repos.reduce((sum, r) => sum + weights[r.risk], 0)
  return Math.round(total / repos.length)
}

export function generateFindings(repos: Array<{ name: string; risk: RiskLevel; updated_at: string; private: boolean; workflows: Workflow[] }>): SecurityFinding[] {
  const findings: SecurityFinding[] = []
  const now = Date.now()

  for (const repo of repos) {
    const thirdParty = repo.workflows.filter(w => isThirdPartyAction(w.path))
    if (thirdParty.length > 0) {
      findings.push({
        type: 'third_party_action',
        severity: 'CRITICAL',
        repo: repo.name,
        detail: `${thirdParty.length} third-party GitHub Action(s) detected — same attack vector as the GitHub breach`,
      })
    }

    const daysOld = Math.floor((now - new Date(repo.updated_at).getTime()) / 86400000)
    if (!repo.private && daysOld > 180) {
      findings.push({
        type: 'stale_repo',
        severity: 'HIGH',
        repo: repo.name,
        detail: `Public repo not updated in ${daysOld} days — likely contains unpatched dependencies`,
      })
    }

    if (!repo.private && repo.risk === 'SAFE') {
      findings.push({
        type: 'public_repo',
        severity: 'LOW',
        repo: repo.name,
        detail: 'Public repository — ensure no sensitive data is exposed',
      })
    }
  }

  return findings
}
