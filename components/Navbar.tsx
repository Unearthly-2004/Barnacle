export function Navbar() {
  return (
    <nav className="border-b-4 border-black bg-[#FFFDF5] px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#FF6B6B] border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000]">
          <span className="text-white font-black text-lg">🐚</span>
        </div>
        <span className="font-black text-2xl uppercase tracking-tight">BARNACLE</span>
      </div>
      <div className="flex items-center gap-6">
        <a href="https://github.com/withcoral/coral" target="_blank" rel="noopener noreferrer"
          className="bg-[#FFD93D] border-4 border-black px-4 py-2 font-black text-sm uppercase tracking-wide shadow-[4px_4px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all duration-100">
          BUILT WITH CORAL ↗
        </a>
      </div>
    </nav>
  )
}
