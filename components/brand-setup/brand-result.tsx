'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import {
  Edit01Icon,
  ArrowRight01Icon,
  CheckmarkCircle01Icon,
} from '@hugeicons/core-free-icons'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const MOCK_COLORS = [
  { hex: '#5E6AD2', role: 'Primary' },
  { hex: '#E0E0FF', role: 'Light' },
  { hex: '#1A1A2E', role: 'Dark' },
  { hex: '#F59E0B', role: 'Accent' },
  { hex: '#111118', role: 'Background' },
]

const MOCK_VOICE_TAGS = ['Professional', 'Innovative', 'Clear', 'Confident', 'Modern']

interface Props {
  domain: string
  onEditManually: () => void
  onStartCreating: () => void
}

export function BrandResult({ domain, onEditManually, onStartCreating }: Props) {
  const brandName = domain
    ? domain.replace(/\.(com|io|co|net|org|app).*/, '').replace(/^www\./, '')
    : 'Acme'
  const displayName = brandName.charAt(0).toUpperCase() + brandName.slice(1)

  return (
    <div className="flex h-full flex-col">
      {/* Topbar */}
      <div className="flex h-[52px] shrink-0 items-center justify-between border-b border-border px-6">
        <div className="flex items-center gap-2.5">
          <HugeiconsIcon icon={CheckmarkCircle01Icon} size={15} className="text-primary" />
          <span className="text-sm font-medium text-foreground">Brand extracted</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">
            {domain || 'yourcompany.com'}
          </span>
          <Button variant="ghost" size="sm" className="h-7 gap-1.5 text-xs" onClick={onEditManually}>
            <HugeiconsIcon icon={Edit01Icon} size={12} />
            Edit manually
          </Button>
        </div>
      </div>

      {/* 2×2 grid body */}
      <div
        className="grid flex-1 overflow-hidden"
        style={{ gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '1px', background: 'hsl(var(--border))' }}
      >
        {/* Cell: Logo */}
        <div className="flex flex-col bg-background p-6">
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground/60">
            Logo & Identity
          </p>
          <div className="flex items-center gap-4">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl text-2xl font-semibold text-white"
              style={{ background: '#5E6AD2' }}
            >
              {displayName.charAt(0)}
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-[17px] font-medium tracking-tight text-foreground">{displayName}</p>
              <p className="text-[12px] text-muted-foreground">Build better products</p>
              <Badge variant="secondary" className="mt-1 w-fit text-[10px]">
                Wordmark detected
              </Badge>
            </div>
          </div>
        </div>

        {/* Cell: Colors */}
        <div className="flex flex-col bg-background p-6">
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground/60">
            Color Palette
          </p>
          <div className="flex flex-col gap-2.5">
            {MOCK_COLORS.map((c) => (
              <div key={c.hex} className="flex items-center gap-3">
                <div
                  className="h-7 w-7 shrink-0 cursor-pointer rounded-md transition-transform hover:scale-110"
                  style={{ background: c.hex }}
                />
                <div className="flex flex-col">
                  <span className="font-mono text-[12px] text-foreground">{c.hex}</span>
                  <span className="text-[10px] text-muted-foreground/60">{c.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cell: Typography */}
        <div className="flex flex-col bg-background p-6">
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground/60">
            Typography
          </p>
          <p className="mb-1.5 text-[28px] font-medium leading-none tracking-tight text-foreground">
            Geist Sans
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {['Display', 'Body', 'Mono'].map((tag) => (
              <span
                key={tag}
                className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-muted-foreground/60">
            Clean, geometric sans-serif with excellent legibility across all sizes.
          </p>
        </div>

        {/* Cell: Brand Info */}
        <div className="flex flex-col bg-background p-6">
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground/60">
            Brand Voice
          </p>
          <div className="mb-3 flex flex-wrap gap-1.5">
            {MOCK_VOICE_TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-card px-2.5 py-1 text-[11px] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="rounded-lg border-l-2 border-primary bg-card px-3 py-2.5">
            <p className="text-[12px] leading-relaxed text-muted-foreground">
              A modern, technology-forward brand that communicates with clarity and precision,
              inspiring confidence in teams building ambitious products.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex shrink-0 items-center justify-between border-t border-border px-6 py-4">
        <p className="text-[12px] text-muted-foreground/50">
          Review your brand before continuing
        </p>
        <div className="flex gap-2">
          <Button variant="outline" className="h-9 gap-1.5 text-[13px]" onClick={onEditManually}>
            <HugeiconsIcon icon={Edit01Icon} size={13} />
            Edit manually
          </Button>
          <Button className="h-9 gap-1.5 text-[13px]" onClick={onStartCreating}>
            Start creating
            <HugeiconsIcon icon={ArrowRight01Icon} size={13} />
          </Button>
        </div>
      </div>
    </div>
  )
}
