export type RiskLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'SAFE'

export interface Repo {
  name: string
  language: string
  updated_at: string
  open_issues_count: number
  private: boolean
  archived: boolean
  fork: boolean
  stargazers_count?: number
  forks_count?: number
  description?: string
}

export interface RepoWithRisk extends Repo {
  workflows: Workflow[]
  risk: RiskLevel
}

export interface Workflow {
  id: string
  name: string
  path: string
  state: string
  created_at?: string
  updated_at?: string
}

export interface Issue {
  number: string
  title: string
  state: string
  created_at: string
  updated_at?: string
  user__login?: string
  comments_count?: string
}

export interface Commit {
  commit__author__name: string
  commit__message: string
  commit__author__date: string
}

export interface ScanResult {
  repos: RepoWithRisk[]
  riskScore: number
  totalRepos: number
  workflowsFound: number
  staleRepos: number
  criticalRepos: number
  findings: string[]
  scanTimestamp: string
}

export interface SecurityFinding {
  type: 'third_party_action' | 'stale_repo' | 'open_issues' | 'archived' | 'fork' | 'public_repo'
  severity: RiskLevel
  repo: string
  detail: string
}

export interface Insight {
  label: string
  value: string | number
  icon?: string
  trend?: 'up' | 'down' | 'neutral'
}

export interface ActivityEvent {
  type: 'commit' | 'issue' | 'workflow' | 'repo_create' | 'repo_update'
  repo: string
  description: string
  timestamp: string
  user: string
}

export interface RepoSummary {
  totalRepos: number
  privateRepos: number
  publicRepos: number
  totalWorkflows: number
  totalIssues: number
  staleRepos: number
  criticalRepos: number
  safeRepos: number
  archivedRepos: number
  forkRepos: number
  languages: Record<string, number>
  riskScore: number
}

export interface WorkflowSummary {
  totalWorkflows: number
  thirdPartyCount: number
  workflowsByRepo: Record<string, Workflow[]>
  suspiciousActions: Array<{ repo: string; workflow: Workflow; action: string }>
}

export interface ScanState {
  status: 'idle' | 'scanning' | 'done' | 'error'
  result: ScanResult | null
  error: string | null
  currentQuery: string
  queriesRun: string[]
}
