// UI_REFERENCE.tsx
// This is a VISUAL REFERENCE for OpenCode — not production code.
// Shows the exact layout, classes, and structure for each component.
// Build the actual components by splitting this into separate files.

// ============================================================
// app/globals.css
// ============================================================
/*
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700;900&display=block');

:root {
  --neo-bg: #FFFDF5;
  --neo-black: #000000;
  --neo-accent: #FF6B6B;
  --neo-secondary: #FFD93D;
  --neo-muted: #C4B5FD;
}

* { box-sizing: border-box; }
body {
  background-color: var(--neo-bg);
  font-family: 'Space Grotesk', sans-serif;
  color: #000;
}

@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.animate-spin-slow { animation: spin-slow 10s linear infinite; }

@keyframes scan-line {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}
.animate-scan { animation: scan-line 1s ease-in-out infinite; }
*/

// ============================================================
// NAVBAR
// ============================================================
export function Navbar() {
  return (
    <nav className="border-b-4 border-black bg-[#FFFDF5] px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#FF6B6B] border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000]">
          <span className="text-white font-black text-lg">🐚</span>
        </div>
        <span className="font-black text-2xl uppercase tracking-tight">BARNACLE</span>
      </div>

      {/* Nav links */}
      <div className="flex items-center gap-6">
        <a href="#" className="font-bold text-sm uppercase tracking-widest hover:bg-black hover:text-white px-3 py-1 border-2 border-transparent hover:border-black transition-all duration-100">
          HOW IT WORKS
        </a>
        <a href="https://github.com/withcoral/coral" target="_blank"
          className="bg-[#FFD93D] border-4 border-black px-4 py-2 font-black text-sm uppercase tracking-wide shadow-[4px_4px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all duration-100">
          BUILT WITH CORAL ↗
        </a>
      </div>
    </nav>
  )
}

// ============================================================
// HERO SECTION
// ============================================================
export function HeroSection({ onScan, isScanning }: { onScan: () => void, isScanning: boolean }) {
  return (
    <section
      className="relative min-h-[85vh] flex items-center border-b-4 border-black overflow-hidden"
      style={{
        backgroundColor: '#FFFDF5',
        backgroundImage: 'radial-gradient(#000 1.5px, transparent 1.5px)',
        backgroundSize: '20px 20px',
      }}
    >
      {/* Decorative: floating badge top-right */}
      <div className="absolute top-16 right-12 bg-[#FF6B6B] border-4 border-black shadow-[8px_8px_0px_0px_#000] px-6 py-3 rotate-3 animate-bounce">
        <p className="font-black text-sm uppercase tracking-widest text-white">3,800 REPOS STOLEN</p>
        <p className="font-bold text-xs text-white/80">MAY 19, 2026 · GITHUB BREACH</p>
      </div>

      {/* Decorative: spinning star */}
      <div className="absolute bottom-20 right-20 text-6xl animate-spin-slow select-none">★</div>
      <div className="absolute top-40 left-8 text-4xl -rotate-12 select-none opacity-30">★</div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-8 py-24">
        {/* Eyebrow label */}
        <div className="inline-block bg-[#C4B5FD] border-4 border-black px-4 py-2 mb-8 shadow-[4px_4px_0px_0px_#000] -rotate-1">
          <span className="font-black text-sm uppercase tracking-widest">PERSONAL GITHUB SECURITY AGENT</span>
        </div>

        {/* Headline — text-stroke style */}
        <h1 className="font-black uppercase leading-none mb-6">
          <span
            className="block text-[120px] tracking-tighter"
            style={{ WebkitTextStroke: '4px black', color: 'transparent' }}
          >
            BARN
          </span>
          <span className="block text-[120px] tracking-tighter text-black -mt-6">
            ACLE.
          </span>
        </h1>

        {/* Subheadline */}
        <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_#000] max-w-2xl mb-10 rotate-1">
          <p className="font-bold text-xl leading-snug">
            The GitHub breach happened because no one was watching.
            <br />
            <span className="text-[#FF6B6B]">Barnacle clings to your repos</span> and never stops looking.
          </p>
        </div>

        {/* CTA Button */}
        <button
          onClick={onScan}
          disabled={isScanning}
          className="bg-[#FF6B6B] border-4 border-black px-12 py-6 font-black text-2xl uppercase tracking-widest shadow-[8px_8px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] hover:translate-x-1 hover:translate-y-1 active:shadow-none active:translate-x-[8px] active:translate-y-[8px] transition-all duration-100 disabled:opacity-70"
        >
          {isScanning ? (
            <span className="animate-scan">⬛ SCANNING YOUR GITHUB...</span>
          ) : (
            '🔍 SCAN MY GITHUB →'
          )}
        </button>

        {/* Trust line */}
        <p className="font-bold text-sm uppercase tracking-widest mt-6 opacity-50">
          POWERED BY CORAL SQL · DATA NEVER LEAVES YOUR MACHINE
        </p>
      </div>
    </section>
  )
}

// ============================================================
// STAT CARDS ROW
// ============================================================
export function StatsRow({ stats }: { stats: {
  totalRepos: number
  workflowsFound: number
  staleRepos: number
  criticalRepos: number
  riskScore: number
}}) {
  return (
    <section
      className="border-b-4 border-black py-12 px-8"
      style={{ backgroundColor: '#FFD93D' }}
    >
      <div className="max-w-6xl mx-auto">
        <p className="font-black text-xs uppercase tracking-widest mb-6">SCAN RESULTS OVERVIEW</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { value: stats.totalRepos, label: 'TOTAL REPOS', bg: '#FFFDF5' },
            { value: stats.workflowsFound, label: 'WORKFLOWS FOUND', bg: '#C4B5FD' },
            { value: stats.staleRepos, label: 'STALE REPOS', bg: '#FFFDF5' },
            { value: stats.criticalRepos, label: 'CRITICAL RISKS', bg: '#FF6B6B' },
            { value: `${stats.riskScore}/100`, label: 'RISK SCORE', bg: stats.riskScore > 60 ? '#FF6B6B' : '#FFFDF5' },
          ].map(({ value, label, bg }) => (
            <div
              key={label}
              className="border-4 border-black p-4 shadow-[6px_6px_0px_0px_#000]"
              style={{ backgroundColor: bg }}
            >
              <p className="font-black text-5xl leading-none">{value}</p>
              <p className="font-bold text-xs uppercase tracking-widest mt-2">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================================
// REPO CARD
// ============================================================
type RiskLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'SAFE'

const riskColors: Record<RiskLevel, string> = {
  CRITICAL: '#FF6B6B',
  HIGH: '#FF6B6B',
  MEDIUM: '#C4B5FD',
  LOW: '#FFD93D',
  SAFE: '#FFD93D',
}

export function RepoCard({ repo }: { repo: {
  name: string
  language: string
  updated_at: string
  open_issues_count: number
  private: boolean
  risk: RiskLevel
  workflows: { name: string, path: string }[]
}}) {
  const daysSince = Math.floor(
    (Date.now() - new Date(repo.updated_at).getTime()) / (1000 * 60 * 60 * 24)
  )

  return (
    <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_#000] transition-all duration-200">
      {/* Card header */}
      <div
        className="border-b-4 border-black p-4 flex items-start justify-between"
        style={{ backgroundColor: riskColors[repo.risk] }}
      >
        <div>
          <h3 className="font-black text-xl uppercase truncate max-w-[180px]">{repo.name}</h3>
          <p className="font-bold text-xs uppercase tracking-widest opacity-70">
            {repo.language || 'UNKNOWN'} · {repo.private ? '🔒 PRIVATE' : '🌐 PUBLIC'}
          </p>
        </div>
        {/* Risk badge */}
        <span className="border-4 border-black bg-white px-3 py-1 font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_#000] -rotate-2 flex-shrink-0">
          {repo.risk}
        </span>
      </div>

      {/* Card body */}
      <div className="p-4 space-y-3">
        <div className="flex justify-between">
          <span className="font-bold text-sm uppercase tracking-wide">LAST UPDATED</span>
          <span className={`font-black text-sm ${daysSince > 180 ? 'text-[#FF6B6B]' : ''}`}>
            {daysSince}d AGO
          </span>
        </div>
        <div className="flex justify-between">
          <span className="font-bold text-sm uppercase tracking-wide">OPEN ISSUES</span>
          <span className={`font-black text-sm ${repo.open_issues_count > 5 ? 'text-[#FF6B6B]' : ''}`}>
            {repo.open_issues_count}
          </span>
        </div>
        {repo.workflows.length > 0 && (
          <div className="border-t-2 border-black pt-3">
            <span className="font-bold text-xs uppercase tracking-widest text-[#FF6B6B]">
              ⚠ {repo.workflows.length} WORKFLOW{repo.workflows.length > 1 ? 'S' : ''} DETECTED
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

// ============================================================
// SECURITY REPORT
// ============================================================
export function SecurityReport({ repos, riskScore }: {
  repos: any[]
  riskScore: number
}) {
  const critical = repos.filter(r => r.risk === 'CRITICAL' || r.risk === 'HIGH')
  const stale = repos.filter(r => {
    const days = Math.floor((Date.now() - new Date(r.updated_at).getTime()) / 86400000)
    return days > 180
  })

  return (
    <div>
      {/* Stats row */}
      <StatsRow stats={{
        totalRepos: repos.length,
        workflowsFound: repos.filter(r => r.workflows?.length > 0).length,
        staleRepos: stale.length,
        criticalRepos: critical.length,
        riskScore,
      }} />

      {/* Critical findings banner */}
      {critical.length > 0 && (
        <section className="bg-[#FF6B6B] border-b-4 border-black py-8 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-4xl">⚠️</span>
              <h2 className="font-black text-3xl uppercase">CRITICAL FINDINGS</h2>
            </div>
            <p className="font-bold text-lg">
              {critical.length} repo{critical.length > 1 ? 's' : ''} with high-risk GitHub Actions detected.
              This is the same attack vector used in the GitHub breach.
            </p>
          </div>
        </section>
      )}

      {/* Repo grid */}
      <section
        className="py-16 px-8"
        style={{
          backgroundColor: '#fff',
          backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="font-black text-4xl uppercase mb-2">ALL REPOSITORIES</h2>
          <p className="font-bold text-sm uppercase tracking-widest mb-8 opacity-50">
            SORTED BY RISK LEVEL · POWERED BY CORAL SQL
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos
              .sort((a, b) => {
                const order = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3, SAFE: 4 }
                return order[a.risk as RiskLevel] - order[b.risk as RiskLevel]
              })
              .map(repo => (
                <RepoCard key={repo.name} repo={repo} />
              ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t-4 border-black py-12 px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <p className="font-black text-2xl text-white uppercase">BARNACLE</p>
            <p className="font-bold text-sm text-white/60 uppercase tracking-widest">
              BUILT WITH CORAL · PIRATES OF THE CORAL-BEAN HACKATHON
            </p>
          </div>
          <div className="text-white font-black text-4xl animate-spin-slow">★</div>
        </div>
      </footer>
    </div>
  )
}

// ============================================================
// MAIN PAGE (app/page.tsx)
// ============================================================
export default function Page() {
  // State: 'idle' | 'scanning' | 'done'
  // On scan: POST /api/scan → get results → show SecurityReport

  return (
    <main>
      <Navbar />
      <HeroSection onScan={() => {}} isScanning={false} />
      {/* After scan: show SecurityReport */}
    </main>
  )
}
