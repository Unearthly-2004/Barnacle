interface ScanButtonProps {
  onClick: () => void
  isScanning: boolean
  disabled?: boolean
}

export function ScanButton({ onClick, isScanning, disabled }: ScanButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isScanning}
      className="bg-[#FF6B6B] border-4 border-black px-12 py-6 font-black text-2xl uppercase tracking-widest shadow-[8px_8px_0px_0px_#000] hover:shadow-[4px_4px_0px_0px_#000] hover:translate-x-1 hover:translate-y-1 active:shadow-none active:translate-x-[8px] active:translate-y-[8px] transition-all duration-100 disabled:opacity-70"
    >
      {isScanning ? (
        <span className="animate-scan">⬛ SCANNING YOUR GITHUB...</span>
      ) : (
        '🔍 SCAN MY GITHUB →'
      )}
    </button>
  )
}
