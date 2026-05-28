interface StatCardProps {
  value: string | number
  label: string
  bgColor?: string
}

export function StatCard({ value, label, bgColor = '#C4B5FD' }: StatCardProps) {
  return (
    <div
      className="border-4 border-black p-4 shadow-[6px_6px_0px_0px_#000]"
      style={{ backgroundColor: bgColor }}
    >
      {typeof value === 'number' ? (
        <p className="font-black text-5xl leading-none">{value}</p>
      ) : (
        <p className="font-black text-4xl leading-none">{value}</p>
      )}
      <p className="font-bold text-xs uppercase tracking-widest mt-2">{label}</p>
    </div>
  )
}
