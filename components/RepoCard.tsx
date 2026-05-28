import type { RepoWithRisk } from '@/types'

const riskColors: Record<string, string> = {
  CRITICAL: '#FF6B6B',
  HIGH: '#FF6B6B',
  MEDIUM: '#C4B5FD',
  LOW: '#FFD93D',
  SAFE: '#FFD93D',
}

export function RepoCard({ repo }: { repo: RepoWithRisk }) {
  const daysSince = Math.floor(
    (Date.now() - new Date(repo.updated_at).getTime()) / (1000 * 60 * 60 * 24)
  )

  return (
    <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_#000] transition-all duration-200">
      <div
        className="border-b-4 border-black p-4 flex items-start justify-between gap-2"
        style={{ backgroundColor: riskColors[repo.risk] }}
      >
        <div className="min-w-0">
          <h3 className="font-black text-xl uppercase truncate max-w-[180px]">{repo.name}</h3>
          <p className="font-bold text-xs uppercase tracking-widest opacity-70">
            {repo.language || 'UNKNOWN'} · {repo.private ? 'PRIVATE' : 'PUBLIC'}
          </p>
        </div>
        <span className="border-4 border-black bg-white px-3 py-1 font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_#000] -rotate-2 flex-shrink-0">
          {repo.risk}
        </span>
      </div>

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
        {repo.workflows && repo.workflows.length > 0 && (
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
