'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  domain: string
  currentStep: number // 0–4 = scanning steps, ≥5 = done (all highlights on, no beam)
}

export function FakeBrowser({ domain, currentStep }: Props) {
  const beamRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    if (currentStep !== 0) {
      if (beamRef.current) beamRef.current.style.opacity = '0'
      return
    }
    let start: number | null = null
    const DURATION = 2000
    function animate(ts: number) {
      if (!start) start = ts
      const progress = ((ts - start) % DURATION) / DURATION
      if (beamRef.current) {
        beamRef.current.style.top = `${progress * 100}%`
        beamRef.current.style.opacity = '1'
      }
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [currentStep])

  const raw = domain
    ? domain.replace(/\.(com|io|co|net|org|app).*/, '').replace(/^www\./, '')
    : 'Acme'
  const name = raw.charAt(0).toUpperCase() + raw.slice(1)

  return (
    <div className="flex h-full flex-col bg-[#0f0f12]">
      {/* Chrome */}
      <div className="flex h-10 shrink-0 items-center gap-3 border-b border-white/[0.07] bg-[#111114] px-3.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c940]/70" />
        </div>
        <div className="flex flex-1 items-center gap-1 rounded-md border border-white/[0.07] bg-white/[0.04] px-2.5 py-1">
          <span className="text-[10px] text-green-500/60">https</span>
          <span className="font-mono text-[10px] text-white/25">://</span>
          <span className="font-mono text-[10px] text-white/45">{domain || 'yourcompany.com'}</span>
        </div>
      </div>

      {/* Viewport */}
      <div className="relative flex-1 overflow-hidden">
        {/* Scan beam */}
        <div ref={beamRef} className="pointer-events-none absolute left-0 right-0 z-20 opacity-0" style={{ top: 0 }}>
          <div className="h-px bg-primary/80 shadow-[0_0_10px_2px_oklch(0.47_0.157_37.304_/_0.35)]" />
        </div>

        {/* Nav */}
        <div className="relative flex h-11 items-center justify-between border-b border-white/[0.06] bg-[#18181c] px-5">
          <div className={cn(
            'absolute inset-y-1.5 left-3 w-24 rounded border border-primary/50 bg-primary/10 transition-all duration-500',
            currentStep >= 0 ? 'opacity-100' : 'opacity-0',
          )} />
          <div className="relative z-10 flex items-center gap-2">
            <div className="h-[18px] w-[18px] rounded-md bg-[#5e6ad2]" />
            <span className="text-[12px] font-semibold text-[#e0e0e0]">{name}</span>
          </div>
          <div className="relative z-10 flex gap-5">
            {['Features', 'Pricing', 'Docs'].map((l) => (
              <span key={l} className="text-[10px] text-[#888]">{l}</span>
            ))}
          </div>
          <div className="relative z-10 rounded bg-[#5e6ad2] px-2.5 py-1 text-[10px] text-white">Get started</div>
        </div>

        {/* Hero */}
        <div className="relative border-b border-white/[0.06] bg-[#0f0f12] px-6 py-6">
          <div className={cn(
            'absolute left-4 right-4 top-3.5 h-14 rounded border border-primary/50 bg-primary/8 transition-all duration-500',
            currentStep >= 2 ? 'opacity-100' : 'opacity-0',
          )} />
          <p className="mb-1.5 text-[8px] font-semibold uppercase tracking-widest text-[#5e6ad2]">Platform</p>
          <h2 className="relative mb-2 text-[20px] font-semibold leading-tight tracking-tight text-[#e8e8e8]">
            Build better products,<br />ship faster.
          </h2>
          <p className="mb-4 text-[10px] leading-relaxed text-[#666]">
            Everything your team needs to collaborate,<br />design, and ship with confidence.
          </p>
          <div className={cn(
            'absolute bottom-10 left-4 right-4 h-8 rounded border border-primary/40 bg-primary/6 transition-all duration-500',
            currentStep >= 3 ? 'opacity-100' : 'opacity-0',
          )} />
          <div className="relative flex gap-2">
            <span className="rounded bg-[#5e6ad2] px-3 py-1.5 text-[9px] text-white">Start free</span>
            <span className="rounded border border-white/10 px-3 py-1.5 text-[9px] text-[#888]">Learn more</span>
          </div>
        </div>

        {/* Color row */}
        <div className="relative border-b border-white/[0.06] bg-[#18181c] px-6 py-4">
          <div className={cn(
            'absolute inset-1.5 rounded border border-primary/50 bg-primary/10 transition-all duration-500',
            currentStep >= 1 ? 'opacity-100' : 'opacity-0',
          )} />
          <p className="relative mb-2.5 font-mono text-[8px] text-[#555]">COLOR PALETTE</p>
          <div className="relative flex gap-3">
            {['#5e6ad2', '#e0e0ff', '#1a1a2e', '#f59e0b', '#111118'].map((c) => (
              <div key={c} className="flex flex-col items-center gap-1.5">
                <div className="h-6 w-6 rounded-md" style={{ background: c }} />
                <span className="font-mono text-[7px] text-[#555]">{c}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="bg-[#0f0f12] px-6 py-4">
          <div className="grid grid-cols-3 gap-2">
            {['Collaborate', 'Design', 'Ship'].map((label) => (
              <div key={label} className="rounded-lg border border-white/[0.06] bg-[#18181c] p-3">
                <div className="mb-2 h-3 w-3 rounded bg-[#5e6ad2]" />
                <p className="text-[10px] font-medium text-[#c0c0c0]">{label}</p>
                <p className="mt-1 text-[8px] leading-relaxed text-[#555]">Powerful tools for modern teams</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
