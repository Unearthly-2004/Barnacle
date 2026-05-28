# ARCHITECTURE.md — Barnacle System Design

## How a Button Click Becomes a Security Report

```
1. User clicks "SCAN MY GITHUB" on the website
         ↓
2. Frontend: fetch('POST /api/scan', { username: 'Unearthly-2004' })
         ↓
3. Next.js API Route: /app/api/scan/route.ts
         ↓
4. lib/coral.ts: spawns `coral sql "SELECT ... FROM github.user_repos ..."`
         ↓
5. Coral binary (WSL2 Ubuntu): translates SQL → GitHub REST API calls
         ↓
6. GitHub API: returns repo data
         ↓
7. Coral: returns ASCII table to stdout
         ↓
8. lib/parser.ts: parses ASCII table → JSON array
         ↓
9. For each repo: repeat steps 4-8 for github.workflows
         ↓
10. lib/risk.ts: scores each repo (CRITICAL/HIGH/MEDIUM/LOW/SAFE)
         ↓
11. API Route: returns { repos, workflows, riskScore, findings }
         ↓
12. Frontend: renders SecurityReport component with Neo-brutalist cards
```

---

## File Responsibilities

### lib/coral.ts
Single function: `coralQuery(sql: string): Promise<string>`
Spawns coral as subprocess, returns stdout, throws on stderr.

```typescript
import { exec } from 'child_process'
import { promisify } from 'util'
const execAsync = promisify(exec)

export async function coralQuery(sql: string): Promise<string> {
  const escaped = sql.replace(/"/g, '\\"')
  const { stdout, stderr } = await execAsync(`coral sql "${escaped}"`, {
    timeout: 30000,
    env: { ...process.env, PATH: `/home/shrujan/.local/bin:${process.env.PATH}` }
  })
  if (stderr && !stdout) throw new Error(stderr)
  return stdout
}
```

### lib/parser.ts
Parses Coral ASCII table output into typed JSON.

Input:
```
+----------+-----------+
| name     | language  |
+----------+-----------+
| Barnacle | TypeScript|
+----------+-----------+
```

Output: `[{ name: 'Barnacle', language: 'TypeScript' }]`

### lib/queries.ts
All SQL as named constants. Never inline SQL in routes.

```typescript
export const QUERIES = {
  allRepos: (username: string) =>
    `SELECT name, language, updated_at, open_issues_count, private, archived, fork
     FROM github.user_repos WHERE owner__login = '${username}'
     ORDER BY updated_at DESC`,

  workflows: (owner: string, repo: string) =>
    `SELECT id, name, path, state FROM github.workflows
     WHERE owner = '${owner}' AND repo = '${repo}'`,

  openIssues: (owner: string, repo: string) =>
    `SELECT number, title, created_at FROM github.issues
     WHERE owner = '${owner}' AND repo = '${repo}' AND state = 'open'
     ORDER BY created_at ASC LIMIT 5`,
}
```

### lib/risk.ts
Risk scoring engine. Pure function, no side effects.

```typescript
export function scoreRepo(repo: Repo, workflows: Workflow[]): RiskLevel {
  const hasThirdPartyActions = workflows.some(w => isThirdParty(w.path))
  const isStale = daysSince(repo.updated_at) > 180
  const manyOpenIssues = repo.open_issues_count > 10

  if (hasThirdPartyActions) return 'CRITICAL'
  if (!repo.private && isStale) return 'HIGH'
  if (manyOpenIssues && isStale) return 'MEDIUM'
  if (repo.fork) return 'MEDIUM'
  if (repo.archived) return 'LOW'
  return 'SAFE'
}

function isThirdParty(workflowPath: string): boolean {
  // Third-party = not actions/*, github/*, not the user's own org
  const trusted = ['actions/', 'github/', 'Unearthly-2004/']
  return !trusted.some(t => workflowPath.includes(t))
}
```

### app/api/scan/route.ts
Main scan endpoint. Orchestrates all queries.

```typescript
export async function POST(req: Request) {
  const { username } = await req.json()

  // 1. Get all repos
  const reposRaw = await coralQuery(QUERIES.allRepos(username))
  const repos = parseCoralTable(reposRaw) as Repo[]

  // 2. For each repo, get workflows (parallel)
  const workflowResults = await Promise.allSettled(
    repos.map(repo =>
      coralQuery(QUERIES.workflows(username, repo.name))
        .then(parseCoralTable)
        .catch(() => [])
    )
  )

  // 3. Score each repo
  const scored = repos.map((repo, i) => {
    const workflows = workflowResults[i].status === 'fulfilled'
      ? workflowResults[i].value as Workflow[]
      : []
    return { ...repo, workflows, risk: scoreRepo(repo, workflows) }
  })

  // 4. Overall risk score (0-100)
  const riskScore = calculateOverallRisk(scored)

  return Response.json({ repos: scored, riskScore })
}
```

---

## Why This Architecture Works for Hackathon

1. No database needed — Coral is the data layer
2. No GitHub token in the frontend — stays in WSL environment
3. One API call from browser triggers the full scan
4. Results are deterministic and auditable — SQL shown in UI
5. Easy to demo: click button, wait 5-10s, see full report

---

## Known Constraints

- Coral runs in WSL2 — Next.js dev server on Windows needs to run inside WSL too
  → Run `npm run dev` from Ubuntu terminal, not Windows terminal
  → Access at http://localhost:3000 from Windows browser (WSL2 shares localhost)

- Coral parallel queries hit GitHub API rate limits
  → Batch workflow queries: do 5 repos at a time, not all 31 at once
  → Add 200ms delay between batches if needed

- Coral ASCII parser edge cases
  → Empty tables return just headers
  → Handle gracefully: return [] not throw

---

## Running Locally

```bash
# In WSL2 Ubuntu terminal:
cd /mnt/e/barnacle
npm install
npm run dev

# Access from Windows browser:
http://localhost:3000
```
