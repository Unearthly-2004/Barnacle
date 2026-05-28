# AGENTS.md — Barnacle
> Personal GitHub Supply Chain Security Agent powered by Coral
> Neo-brutalism design system. Read this fully before writing any code.

---

## Problem Statement

On May 19, 2026, GitHub lost 3,800 internal repositories.
Entry point: one poisoned VS Code extension on one employee's machine.
It was live for 18 minutes. That was enough.

TeamPCP has now compromised GitHub, Trivy, Checkmarx, Bitwarden CLI,
and TanStack — all in 2026 — all through developer tooling.

The blind spot: developers have ZERO visibility into which of their repos,
workflows, and dependencies are silently exposed right now.

Barnacle fixes that. It clings to your GitHub and never lets go.

---

## What Barnacle Is

A web-based personal security intelligence agent.
User opens the site, clicks a scan button, Barnacle runs Coral SQL
queries against their GitHub via a Node.js backend, and renders
the results as a live security report — no CLI needed.

"Which of my repos use third-party GitHub Actions?" → one click → answer.
"Which repos haven't been touched in 6 months?" → one click → answer.
"Am I exposed like GitHub was?" → one click → answer.

---

## Architecture

```
Browser (Next.js frontend — Neo-brutalism UI)
    ↓  fetch('/api/scan')
Node.js API Routes (Next.js /app/api/)
    ↓  spawn('coral', ['sql', '...'])
Coral (running in WSL2 Ubuntu)
    ↓  GitHub REST API
GitHub (Unearthly-2004's repos, workflows, issues)
```

The backend spawns Coral as a subprocess for each query.
Results come back as plain text tables, parsed into JSON, sent to frontend.
Frontend renders them as Neo-brutalist security cards.

---

## Tech Stack

- Framework: Next.js 14 (App Router)
- Language: TypeScript strict mode
- Styling: Tailwind CSS with Neo-brutalism design system
- Font: Space Grotesk (900 weight for headings, 700 for body)
- Icons: lucide-react (stroke-[3px] thick style)
- Data: Coral subprocess calls — NO direct GitHub API calls
- Agent brain: Anthropic SDK (claude-sonnet-4-20250514)

---

## Design System: Neo-Brutalism

### Colors
- Background (canvas): #FFFDF5 (cream)
- Foreground (ink): #000000 (pure black)
- Accent (hot red): #FF6B6B — danger alerts, primary CTA
- Secondary (vivid yellow): #FFD93D — safe status, badges
- Muted (soft violet): #C4B5FD — info cards, headers
- White: #FFFFFF — contrast panels

### Rules
- border-4 border-black on EVERYTHING
- Shadows: solid offset, zero blur → box-shadow: 8px 8px 0px 0px #000
- No rounded corners except rounded-full for badges
- Font weight: 900 headings, 700 body — nothing lighter
- Buttons push down on click: active:translate-x-[2px] active:translate-y-[2px] active:shadow-none
- Cards lift on hover: hover:-translate-y-2 hover:shadow-[16px_16px_0px_0px_#000]
- Backgrounds: always textured (halftone dots, grid pattern, noise)
- ALL CAPS for headings, labels, buttons

### Halftone background pattern
```css
background-image: radial-gradient(#000 1.5px, transparent 1.5px);
background-size: 20px 20px;
```

### Grid pattern
```css
background-image: linear-gradient(to right, rgba(0,0,0,0.1) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(0,0,0,0.1) 1px, transparent 1px);
background-size: 40px 40px;
```

---

## Developer Environment

- GitHub username: Unearthly-2004
- Coral: installed at /home/shrujan/.local/bin/coral (v0.2.1)
- Coral config: ~/.config/coral/ (GitHub source already connected)
- OS: Windows 11 + WSL2 Ubuntu 26.04
- All coral commands run inside WSL2 — Linux paths only

---

## Critical Coral Constraints (From Live Testing)

1. github.commits → requires WHERE repo = <constant>
2. github.repos → DO NOT USE → use github.user_repos instead
3. github.user_repos → use WHERE owner__login = 'Unearthly-2004'
4. github.workflows → requires WHERE owner = <constant> AND repo = <constant>
5. github.issues → requires WHERE owner AND repo AND state filters
6. Coral is READ-ONLY — no mutations ever
7. Always inspect coral.columns before querying a new table

---

## Working SQL Queries

### All repos with health data
```sql
SELECT name, language, updated_at, open_issues_count, private, archived, fork
FROM github.user_repos
WHERE owner__login = 'Unearthly-2004'
ORDER BY updated_at DESC
```

### GitHub Actions workflows for a repo
```sql
SELECT id, name, path, state
FROM github.workflows
WHERE owner = 'Unearthly-2004' AND repo = 'LedgerNest'
```

### Open issues for a repo
```sql
SELECT number, title, state, created_at, user__login
FROM github.issues
WHERE owner = 'Unearthly-2004' AND repo = 'LedgerNest' AND state = 'open'
ORDER BY created_at ASC
```

### Recent commits for a repo
```sql
SELECT commit__author__name, commit__message, commit__author__date
FROM github.commits
WHERE owner = 'Unearthly-2004' AND repo = 'LedgerNest'
ORDER BY commit__author__date DESC
LIMIT 10
```

---

## Project Structure

```
barnacle/
├── AGENTS.md                    ← this file
├── package.json
├── tsconfig.json
├── tailwind.config.ts           ← neo-brutalism tokens
├── app/
│   ├── layout.tsx               ← Space Grotesk font, global styles
│   ├── page.tsx                 ← hero + scan dashboard
│   ├── globals.css              ← neo-brutalism base styles
│   └── api/
│       ├── scan/route.ts        ← POST: runs full security scan
│       ├── repos/route.ts       ← GET: list all repos
│       ├── workflows/route.ts   ← GET: workflows for a repo
│       └── issues/route.ts      ← GET: open issues for a repo
├── components/
│   ├── HeroSection.tsx          ← big headline + scan CTA
│   ├── ScanButton.tsx           ← the main action button
│   ├── RepoCard.tsx             ← security status per repo
│   ├── SecurityReport.tsx       ← full report after scan
│   ├── RiskBadge.tsx            ← CRITICAL / SAFE / WARNING badge
│   ├── StatCard.tsx             ← numbers: total repos, risks found
│   └── WorkflowAudit.tsx        ← GitHub Actions risk display
├── lib/
│   ├── coral.ts                 ← Coral subprocess helper
│   ├── queries.ts               ← all SQL query strings
│   └── parser.ts                ← parse Coral table output → JSON
└── types/
    └── index.ts                 ← Repo, Workflow, Issue, ScanResult types
```

---

## UI Pages & Flow

### Page 1: Hero / Landing (page.tsx)
- Big neo-brutalist headline: "BARNACLE" in massive text-stroke style
- Subheadline: "The GitHub breach happened because no one was watching."
- One massive CTA button: "SCAN MY GITHUB" (red, border-4, hard shadow)
- Halftone dot background
- Decorative: floating rotated badge "3,800 REPOS STOLEN" in red
- Animated spinning star decorations

### Page 2: Scan Running (same page, state change)
- Button transforms to "SCANNING..." with animate-pulse
- Live query log showing which SQL is running
- Neo-brutalist progress indicators

### Page 3: Report (same page, results state)
- Stat cards row: Total Repos / Workflows Found / Stale Repos / Risk Score
- Repo grid: each repo as a card with risk level badge
- Workflow audit section: which repos use third-party Actions
- Stale repos section: not updated in 180+ days
- "SHARE REPORT" and "RESCAN" buttons at bottom

---

## API Route Logic

### POST /api/scan
```typescript
// 1. Query all repos
// 2. For each repo, query workflows
// 3. Flag repos with third-party Actions (not actions/checkout etc.)
// 4. Flag repos not updated in 180 days
// 5. Flag public repos with open issues > 5
// 6. Return: { repos, workflows, riskScore, findings }
```

### lib/coral.ts
```typescript
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)

export async function coralQuery(sql: string): Promise<string> {
  const { stdout, stderr } = await execAsync(`coral sql "${sql.replace(/"/g, '\\"')}"`)
  if (stderr) throw new Error(stderr)
  return stdout
}
```

### lib/parser.ts
Parse Coral's ASCII table output into JSON array:
```
+--------+----------+
| name   | language |
+--------+----------+
| Foo    | JS       |
+--------+----------+
```
→ `[{ name: 'Foo', language: 'JS' }]`

---

## Risk Scoring Logic

Each repo gets a risk level:

| Condition | Risk |
|-----------|------|
| Uses third-party GitHub Actions | CRITICAL |
| Public + not updated 180+ days | HIGH |
| Open issues > 10 + not updated 90 days | MEDIUM |
| Fork repo (upstream could be compromised) | MEDIUM |
| Archived | LOW |
| Active + private + no workflows | SAFE |

Overall risk score = weighted sum across all repos (0-100).

---

## The Pitch (Tell Judges This)

"GitHub lost 3,800 repos because one developer installed a bad VS Code extension.
The extension harvested their GitHub token silently.

Barnacle is what that developer should have been running.

It clings to your GitHub account — like a barnacle on a ship —
and never stops watching. One click tells you:
which repos use third-party Actions (the attack vector),
which are stale and unpatched,
and what your overall blast radius is if your token gets stolen.

Powered by Coral SQL — one query across 30+ repos instead of 30 API calls."

---

## Build Order for OpenCode

1. package.json + tsconfig.json + tailwind.config.ts
2. app/globals.css — neo-brutalism base (Space Grotesk, CSS variables)
3. app/layout.tsx — font loading
4. lib/coral.ts — Coral subprocess helper
5. lib/parser.ts — ASCII table parser
6. lib/queries.ts — all SQL strings
7. types/index.ts — TypeScript types
8. app/api/scan/route.ts — main scan endpoint
9. components/RiskBadge.tsx — CRITICAL/HIGH/MEDIUM/SAFE badge
10. components/StatCard.tsx — number stat display
11. components/RepoCard.tsx — per-repo security card
12. components/ScanButton.tsx — the main CTA
13. components/HeroSection.tsx — landing hero
14. components/SecurityReport.tsx — full results view
15. app/page.tsx — ties everything together

---

## OpenCode Instructions

You are building Barnacle — a Neo-brutalist GitHub security agent web app.

RULES:
- Next.js 14 App Router, TypeScript strict
- Tailwind CSS with Neo-brutalism design system (defined above)
- Space Grotesk font, 900 weight headings, 700 body
- border-4 border-black on ALL components
- Hard shadows: shadow-[8px_8px_0px_0px_#000]
- Buttons push down on click, cards lift on hover
- ALL CAPS headings and labels
- Coral subprocess for ALL data — never GitHub REST API directly
- Coral runs in WSL2 — paths are Linux (/home/shrujan/.local/bin/coral)
- Parse Coral ASCII table output into JSON in lib/parser.ts

The UI should feel like a hacker zine printed on newsprint.
Loud. Bold. In-your-face. But functional and fast.

Start with package.json. Follow the build order exactly.
