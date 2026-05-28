import type { RiskLevel } from '@/types'

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  const isRed = risk === 'CRITICAL' || risk === 'HIGH'
  const isYellow = risk === 'LOW' || risk === 'SAFE'
  const bgColor = isRed ? '#FF6B6B' : isYellow ? '#FFD93D' : '#C4B5FD'
  const isRotated = risk === 'CRITICAL'

  return (
    <span
      className={`border-4 border-black rounded-full px-4 py-1 font-black text-sm uppercase tracking-widest shadow-[4px_4px_0px_0px_#000] ${isRotated ? 'rotate-2' : ''} flex-shrink-0`}
      style={{ backgroundColor: bgColor, color: isRed ? '#fff' : '#000' }}
    >
      {risk}
    </span>
  )
}
