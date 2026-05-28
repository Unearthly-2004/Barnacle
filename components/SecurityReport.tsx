import type { RepoWithRisk } from '@/types'
import { StatCard } from './StatCard'
import { RepoCard } from './RepoCard'

interface SecurityReportProps {
  repos: RepoWithRisk[]
  riskScore: number
  totalRepos: number
  workflowsFound: number
  staleRepos: number
  criticalRepos: number
  findings: string[]
  onRescan: () => void
  isScanning: boolean
}

type RiskLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'SAFE'
const riskOrder: Record<RiskLevel, number> = {
  CRITICAL: 0,
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3,
  SAFE: 4,
}

export function SecurityReport({
  repos,
  riskScore,
  totalRepos,
  workflowsFound,
  staleRepos,
  criticalRepos,
  findings,
  onRescan,
  isScanning,
}: SecurityReportProps) {
  const critical = repos.filter(r => r.risk === 'CRITICAL' || r.risk === 'HIGH')
  const sortedRepos = [...repos].sort(
    (a, b) => riskOrder[a.risk] - riskOrder[b.risk]
  )

  return (
    <div>
      <section className="bg-[#FFD93D] border-b-4 border-black py-12 px-8">
        <div className="max-w-6xl mx-auto">
          <p className="font-black text-xs uppercase tracking-widest mb-6">SCAN RESULTS OVERVIEW</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <StatCard value={totalRepos} label="TOTAL REPOS" bgColor="#FFFDF5" />
            <StatCard value={workflowsFound} label="REPOS WITH WORKFLOWS" bgColor="#C4B5FD" />
            <StatCard value={staleRepos} label="STALE REPOS" bgColor="#FFFDF5" />
            <StatCard value={criticalRepos} label="CRITICAL RISKS" bgColor="#FF6B6B" />
            <StatCard value={`${riskScore}/100`} label="RISK SCORE" bgColor={riskScore > 60 ? '#FF6B6B' : '#FFFDF5'} />
          </div>
        </div>
      </section>

      {critical.length > 0 && (
        <section className="bg-[#FF6B6B] border-b-4 border-black py-8 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-4xl">⚠</span>
              <h2 className="font-black text-3xl uppercase">CRITICAL FINDINGS</h2>
            </div>
            <p className="font-bold text-lg">
              {critical.length} repo{critical.length > 1 ? 's' : ''} with high-risk GitHub Actions detected.
              This is the same attack vector used in the GitHub breach.
            </p>
          </div>
        </section>
      )}

      <section
        className="py-16 px-8"
        style={{
          backgroundColor: '#fff',
          backgroundImage:
            'linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-black text-4xl uppercase">ALL REPOSITORIES</h2>
            <button
              onClick={onRescan}
              disabled={isScanning}
              className="bg-[#FFD93D] border-4 border-black px-6 py-3 font-bold text-base uppercase tracking-wide shadow-[6px_6px_0px_0px_#000] active:shadow-none active:translate-x-[6px] active:translate-y-[6px] transition-all duration-100 disabled:opacity-70"
            >
              {isScanning ? 'SCANNING...' : 'RESCAN'}
            </button>
          </div>
          <p className="font-bold text-sm uppercase tracking-widest mb-8 opacity-50">
            SORTED BY RISK LEVEL · POWERED BY CORAL SQL
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedRepos.map(repo => (
              <RepoCard key={repo.name} repo={repo} />
            ))}
          </div>
        </div>
      </section>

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
