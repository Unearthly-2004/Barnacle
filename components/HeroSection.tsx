import { ScanButton } from './ScanButton'

interface HeroSectionProps {
  onScan: () => void
  isScanning: boolean
}

export function HeroSection({ onScan, isScanning }: HeroSectionProps) {
  return (
    <section
      className="relative min-h-[85vh] flex items-center border-b-4 border-black overflow-hidden"
      style={{
        backgroundColor: '#FFFDF5',
        backgroundImage: 'radial-gradient(#000 1.5px, transparent 1.5px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="absolute top-16 right-12 bg-[#FF6B6B] border-4 border-black shadow-[8px_8px_0px_0px_#000] px-6 py-3 rotate-3 animate-bounce hidden lg:block">
        <p className="font-black text-sm uppercase tracking-widest text-white">3,800 REPOS STOLEN</p>
        <p className="font-bold text-xs text-white/80">MAY 19, 2026 · GITHUB BREACH</p>
      </div>

      <div className="absolute bottom-20 right-20 text-6xl animate-spin-slow select-none">★</div>
      <div className="absolute top-40 left-8 text-4xl -rotate-12 select-none opacity-30">★</div>

      <div className="max-w-6xl mx-auto px-8 py-24">
        <div className="inline-block bg-[#C4B5FD] border-4 border-black px-4 py-2 mb-8 shadow-[4px_4px_0px_0px_#000] -rotate-1">
          <span className="font-black text-sm uppercase tracking-widest">PERSONAL GITHUB SECURITY AGENT</span>
        </div>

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

        <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_#000] max-w-2xl mb-10 rotate-1">
          <p className="font-bold text-xl leading-snug">
            The GitHub breach happened because no one was watching.
            <br />
            <span className="text-[#FF6B6B]">Barnacle clings to your repos</span> and never stops looking.
          </p>
        </div>

        <ScanButton onClick={onScan} isScanning={isScanning} />

        <p className="font-bold text-sm uppercase tracking-widest mt-6 opacity-50">
          POWERED BY CORAL SQL · DATA NEVER LEAVES YOUR MACHINE
        </p>
      </div>
    </section>
  )
}
