'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { MagicWand01Icon } from '@hugeicons/core-free-icons'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Props {
  onExtract: (domain: string) => void
  onManual: (domain: string) => void
}

export function DomainEntry({ onExtract, onManual }: Props) {
  const [domain, setDomain] = useState('')
  const handleExtract = () => {
    if (!domain.trim()) return
    onExtract(domain.trim())
  }

  const handleManual = () => onManual(domain.trim())

  return (
    <div className="flex h-full">
      {/* ── Left column: video ── */}
      <div className="relative w-3/5 shrink-0 overflow-hidden border-r border-border bg-card">
        <video
          src="/video/brand-extraction.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        />
        {/* subtle gradient overlay at bottom so it blends into edge */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-card/60 to-transparent" />
      </div>

      {/* ── Right column: form ── */}
      <div className="flex flex-1 flex-col items-center justify-center px-12">
        {/* Logo */}
        <div className="mb-12 flex items-center gap-2 text-sm font-medium tracking-[0.12em] text-muted-foreground">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
            <span className="text-xs font-bold text-primary-foreground">B</span>
          </div>
          BREW
        </div>

        {/* Eyebrow */}
        <p className="mb-4 text-[11px] font-medium uppercase tracking-widest text-primary">
          Brand Setup
        </p>

        {/* Title */}
        <h1 className="mb-3 text-center text-[30px] font-medium leading-tight tracking-[-0.02em] text-foreground">
          What&apos;s your brand?
        </h1>

        {/* Subtitle */}
        <p className="mb-10 max-w-85 text-center text-[14px] leading-relaxed text-muted-foreground">
          Enter your website and we&apos;ll extract your brand identity
          automatically — or set it up manually.
        </p>

        {/* Input + actions */}
        <div className="flex w-full max-w-sm flex-col gap-2.5">
          {/* Domain input */}
          <div
            className={cn(
              'flex items-center rounded-[10px] border border-border bg-card transition-all',
              'focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/20',
            )}
          >
            <span className="shrink-0 select-none pl-3.5 font-mono text-sm text-muted-foreground/60">
              https://
            </span>
            <input
              className="flex-1 bg-transparent py-3.25 pl-1 pr-3.5 font-mono text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
              placeholder="yourcompany.com"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleExtract()}
              autoFocus
            />
          </div>

          {/* Primary action */}
          <Button
            className="h-10.5 w-full gap-1.5 text-[13px]"
            onClick={handleExtract}
            disabled={!domain.trim()}
          >
            <HugeiconsIcon icon={MagicWand01Icon} size={14} />
            Extract brand
          </Button>

          {/* Manual fallback hint */}
          <p className="px-0.5 text-center text-[12px] text-muted-foreground/50">
            No website?{' '}
            <button
              onClick={handleManual}
              className="text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
            >
              Set up manually
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
