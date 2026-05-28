import { NextResponse } from 'next/server'
import { coralQuery } from '@/lib/coral'
import { parseCoralTable } from '@/lib/parser'
import { QUERIES } from '@/lib/queries'
import { scoreRepo, calculateOverallRisk } from '@/lib/risk'
import type { Repo, Workflow, RepoWithRisk } from '@/types'

export async function POST(req: Request) {
  try {
    const { username = 'Unearthly-2004' } = await req.json()

    const reposRaw = await coralQuery(QUERIES.allRepos(username))
    const repos = parseCoralTable<Repo>(reposRaw)

    if (repos.length === 0) {
      return NextResponse.json({
        repos: [],
        riskScore: 0,
        totalRepos: 0,
        workflowsFound: 0,
        staleRepos: 0,
        criticalRepos: 0,
        findings: ['No repositories found.'],
      })
    }

    const workflowResults: Workflow[][] = []
    const batchSize = 5
    for (let i = 0; i < repos.length; i += batchSize) {
      const batch = repos.slice(i, i + batchSize)
      const results = await Promise.allSettled(
        batch.map(repo =>
          coralQuery(QUERIES.workflows(username, repo.name))
            .then(raw => parseCoralTable<Workflow>(raw))
            .catch(() => [] as Workflow[])
        )
      )
      workflowResults.push(...results.map(r =>
        r.status === 'fulfilled' ? r.value : []
      ))
      if (i + batchSize < repos.length) {
        await new Promise(r => setTimeout(r, 200))
      }
    }

    const scored: RepoWithRisk[] = repos.map((repo, i) => ({
      ...repo,
      workflows: workflowResults[i] || [],
      risk: scoreRepo(repo, workflowResults[i] || []),
    }))

    const staleRepos = scored.filter(r => {
      const days = Math.floor(
        (Date.now() - new Date(r.updated_at).getTime()) / 86400000
      )
      return days > 180
    })

    const criticalRepos = scored.filter(
      r => r.risk === 'CRITICAL' || r.risk === 'HIGH'
    )

    const riskScore = calculateOverallRisk(scored)
    const reposWithWorkflows = scored.filter(r => r.workflows.length > 0)

    const findings: string[] = []
    if (criticalRepos.length > 0) {
      findings.push(
        `${criticalRepos.length} repo(s) with high-risk GitHub Actions detected. This is the same attack vector used in the May 2026 GitHub breach.`
      )
    }
    if (staleRepos.length > 0) {
      findings.push(
        `${staleRepos.length} repo(s) not updated in 180+ days. These likely have unpatched dependencies.`
      )
    }
    if (reposWithWorkflows.length > 0) {
      findings.push(
        `${reposWithWorkflows.length} repo(s) use GitHub Actions workflows. Auditing third-party actions is critical.`
      )
    }

    return NextResponse.json({
      repos: scored,
      riskScore,
      totalRepos: repos.length,
      workflowsFound: reposWithWorkflows.length,
      staleRepos: staleRepos.length,
      criticalRepos: criticalRepos.length,
      findings,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
