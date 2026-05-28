# BARNACLE

> Personal GitHub Supply Chain Security Agent

BARNACLE is a local-first GitHub security agent that scans repositories, workflows, and developer activity to identify risky configurations, stale projects, and potential supply chain attack vectors.

Built with Coral SQL, Next.js, and TypeScript.

---

## FEATURES

- 🔍 Scan all GitHub repositories using Coral SQL
- ⚠️ Detect risky third-party GitHub Actions
- 📊 Generate repo risk scores
- 🛡️ Security posture dashboard
- ⚡ Local-first architecture
- 🚫 No database required
- 🔄 Fast scans with minimal API overhead

---

## TECH STACK

- Next.js 14
- TypeScript
- Coral SQL
- Tailwind CSS
- Lucide React
- WSL2 Ubuntu

---

## HOW IT WORKS

```txt
Browser → API Route → Coral → GitHub API → Report
```

Barnacle uses Coral SQL to query GitHub resources with SQL instead of manually orchestrating dozens of API calls.

Example:

```sql
SELECT name, language, updated_at
FROM github.user_repos
WHERE owner__login = 'your-github-username'
```

---

## SETUP

### 1. Install Coral

```bash
curl -fsSL https://withcoral.com/install.sh | bash
```

### 2. Add GitHub Source

```bash
coral source add --interactive github
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

---

## PROJECT STRUCTURE

```txt
/app
/components
/lib
/api
/styles
```

---

## KEY INSIGHTS

- Coral reduced 90+ GitHub API calls to just 3 SQL queries
- No manual pagination logic required
- SQL-based querying dramatically simplified repository analysis
- Local execution keeps repository data private

---

## ROADMAP

- GitHub OAuth integration
- Scheduled security scans
- Slack/email alerts
- Additional data sources
- Automated issue generation for critical findings

---

## LINKS

### Medium Article

[I Built a GitHub Security Agent in 48 Hours Using Coral — Here’s Exactly How](https://medium.com/@kharwadeyshrujan/i-built-a-github-security-agent-in-48-hours-using-coral-heres-exactly-how-5efa0977fb7f)

### Twitter/X Post

[Barnacle Project Post on X](https://x.com/ShrujanK15/status/2059958999806841294?s=20)

---

## AUTHOR

Shrujan Kharwadey

GitHub: https://github.com/Unearthly-2004
