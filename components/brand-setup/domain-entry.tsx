'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  MagicWand01Icon,
  Edit01Icon,
  Globe02Icon,
  InformationCircleIcon,
} from '@hugeicons/core-free-icons'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Props {
  onExtract: (domain: string) => void
  onManual: (domain: string) => void
}

export function DomainEntry({ onExtract, onManual }: Props) {
  const [domain, setDomain] = useState('')
  const [showNotice, setShowNotice] = useState(false)

  const handleExtract = () => {
    if (!domain.trim()) return
    onExtract(domain.trim())
  }

  const handleManual = () => {
    setShowNotice(true)
    onManual(domain.trim())
  }

  return (
    <div className="flex h-full flex-col items-center justify-center">
      {/* Logo */}
      <div className="mb-12 flex items-center gap-2 text-sm font-medium tracking-[0.12em] text-muted-foreground">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
          <span className="text-xs font-bold text-primary-foreground">B</span>
        </div>
        BREW
      </div>

      {/* Eyebrow */}
      <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.1em] text-primary">
        Brand Setup
      </p>

      {/* Title */}
      <h1 className="mb-3 text-center text-[32px] font-medium leading-tight tracking-[-0.02em] text-foreground">
        What&apos;s your brand?
      </h1>

      {/* Subtitle */}
      <p className="mb-10 max-w-[380px] text-center text-[15px] leading-relaxed text-muted-foreground">
        Enter your website and we&apos;ll extract your brand identity
        automatically — or set it up manually.
      </p>

      {/* Input + actions */}
      <div className="flex w-[440px] flex-col gap-2.5">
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
            className="flex-1 bg-transparent py-[13px] pl-1 pr-3.5 font-mono text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
            placeholder="yourcompany.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleExtract()}
            autoFocus
          />
        </div>

        {/* Action row */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="h-[42px] flex-1 gap-1.5 text-[13px]"
            onClick={handleManual}
          >
            <HugeiconsIcon icon={Edit01Icon} size={14} />
            Set up manually
          </Button>
          <Button
            className="h-[42px] flex-[2] gap-1.5 text-[13px]"
            onClick={handleExtract}
            disabled={!domain.trim()}
          >
            <HugeiconsIcon icon={MagicWand01Icon} size={14} />
            Extract brand
          </Button>
        </div>

        {/* Notice — shown after clicking manual */}
        {showNotice && (
          <div className="flex items-start gap-2.5 rounded-[10px] border border-border bg-muted/40 px-3.5 py-3">
            <HugeiconsIcon
              icon={InformationCircleIcon}
              size={14}
              className="mt-0.5 shrink-0 text-primary"
            />
            <p className="text-[12px] leading-relaxed text-muted-foreground">
              Brand is required to start creating. You can upload logo, fonts,
              colors or brand guidelines to set it up without a website.
            </p>
          </div>
        )}

        {/* Quiet hint */}
        {!showNotice && (
          <div className="flex items-center gap-1.5 px-0.5">
            <HugeiconsIcon
              icon={Globe02Icon}
              size={12}
              className="text-muted-foreground/40"
            />
            <p className="text-[11px] text-muted-foreground/40">
              No website? Use &ldquo;Set up manually&rdquo; to upload brand
              assets directly.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
