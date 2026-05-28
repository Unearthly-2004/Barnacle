'use client'

import { useState, useCallback } from 'react'
import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { SecurityReport } from '@/components/SecurityReport'
import type { RepoWithRisk } from '@/types'

export default function Page() {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'done' | 'error'>('idle')
  const [data, setData] = useState<{
    repos: RepoWithRisk[]
    riskScore: number
    totalRepos: number
    workflowsFound: number
    staleRepos: number
    criticalRepos: number
    findings: string[]
  } | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleScan = useCallback(async () => {
    setStatus('scanning')
    setError(null)

    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'Unearthly-2004' }),
      })

      if (!res.ok) {
        const errData = await res.json()
        throw new Error(errData.error || `HTTP ${res.status}`)
      }

      const result = await res.json()
      setData(result)
      setStatus('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
      setStatus('error')
    }
  }, [])

  return (
    <main>
      <Navbar />
      {status === 'idle' && <HeroSection onScan={handleScan} isScanning={false} />}

      {status === 'scanning' && (
        <section className="relative min-h-[85vh] flex items-center border-b-4 border-black overflow-hidden"
          style={{
            backgroundColor: '#FFFDF5',
            backgroundImage: 'radial-gradient(#000 1.5px, transparent 1.5px)',
            backgroundSize: '20px 20px',
          }}
        >
          <div className="max-w-6xl mx-auto px-8 py-24 text-center">
            <div className="inline-block bg-white border-4 border-black px-12 py-8 shadow-[8px_8px_0px_0px_#000]">
              <p className="font-black text-2xl uppercase tracking-tight mb-6 animate-scan">⬛ SCANNING YOUR GITHUB...</p>
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-4 h-4 bg-[#FF6B6B] border-2 border-black animate-scan" />
                <div className="w-4 h-4 bg-[#FFD93D] border-2 border-black animate-scan" style={{ animationDelay: '0.2s' }} />
                <div className="w-4 h-4 bg-[#C4B5FD] border-2 border-black animate-scan" style={{ animationDelay: '0.4s' }} />
              </div>
              <p className="font-bold text-sm uppercase tracking-widest opacity-70">
                QUERYING REPOS · FETCHING WORKFLOWS · ANALYZING RISK
              </p>
            </div>
          </div>
        </section>
      )}

      {status === 'error' && (
        <section className="bg-[#FF6B6B] border-b-4 border-black py-16 px-8">
          <div className="max-w-6xl mx-auto text-center">
            <p className="font-black text-2xl uppercase text-white mb-4">SCAN FAILED</p>
            <p className="font-bold text-lg text-white/80 mb-6">{error}</p>
            <button
              onClick={handleScan}
              className="bg-white border-4 border-black px-8 py-4 font-black text-lg uppercase tracking-widest shadow-[6px_6px_0px_0px_#000] active:shadow-none active:translate-x-[6px] active:translate-y-[6px] transition-all duration-100"
            >
              TRY AGAIN
            </button>
          </div>
        </section>
      )}

      {status === 'done' && data && (
        <SecurityReport
          repos={data.repos}
          riskScore={data.riskScore}
          totalRepos={data.totalRepos}
          workflowsFound={data.workflowsFound}
          staleRepos={data.staleRepos}
          criticalRepos={data.criticalRepos}
          findings={data.findings}
          onRescan={handleScan}
          isScanning={false}
        />
      )}
    </main>
  )
}
