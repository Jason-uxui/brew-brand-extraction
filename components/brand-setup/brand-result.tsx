'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight01Icon, Edit01Icon, Cancel01Icon } from '@hugeicons/core-free-icons'
import { Button } from '@/components/ui/button'
import { FakeBrowser } from './fake-browser'

const BRAND_COLORS = [
  { name: 'Primary',   hex: '#5E6AD2' },
  { name: 'Secondary', hex: '#8B93E3' },
  { name: 'Tertiary',  hex: '#A5B4FC' },
  { name: 'Neutral',   hex: '#3A3A44' },
  { name: 'Surface',   hex: '#1A1A2E' },
]

const FONTS = {
  headlineFont: 'Playfair',
  bodyFont: 'Inter',
}

const BRAND_TONE = ['Modern', 'Minimal', 'Professional', 'Trustworthy']

const PRIMARY_HEX = BRAND_COLORS[0].hex

interface Props {
  domain: string
  onClose: () => void
  onEditManually: () => void
  onStartCreating: () => void
}

export function BrandResult({ domain, onClose, onEditManually, onStartCreating }: Props) {
  const raw = domain
    ? domain.replace(/\.(com|io|co|net|org|app).*/, '').replace(/^www\./, '')
    : 'Acme'
  const name = raw.charAt(0).toUpperCase() + raw.slice(1)

  return (
    <div className="relative h-full overflow-hidden">
      {/* Background: browser, dimmed */}
      <div className="pointer-events-none h-full opacity-30">
        <FakeBrowser domain={domain} currentStep={5} />
      </div>

      {/* Backdrop — click to close */}
      <div className="absolute inset-0 bg-background/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="absolute inset-0 flex items-center justify-center p-8" onClick={onClose}>
        <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-card shadow-2xl" onClick={(e) => e.stopPropagation()}>

          {/* Hero banner */}
          <div
            className="relative h-20 bg-muted"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-black/25 text-white/70 backdrop-blur-sm transition-colors hover:bg-black/40 hover:text-white"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={11} />
            </button>
            {/* Logo floating up */}
            <div className="absolute bottom-0 left-4 translate-y-1/2">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl text-base font-bold text-white shadow-lg ring-[2.5px] ring-card"
                style={{ background: PRIMARY_HEX }}
              >
                {name.charAt(0)}
              </div>
            </div>
          </div>

          {/* Brand name */}
          <div className="px-4 pb-0 pt-8">
            <p className="text-[16px] font-bold tracking-tight text-foreground">{name}</p>
            <p className="text-[11px] text-muted-foreground">SaaS · Product Tools · B2B</p>
          </div>

          <div className="mx-4 my-3.5 h-px bg-border" />

          {/* Colors */}
          <div className="px-4">
            <p className="mb-2.5 text-[9px] font-semibold uppercase tracking-widest text-muted-foreground/50">Colors</p>
            <div className="flex items-center gap-2">
              {BRAND_COLORS.map((c, i) => (
                <div
                  key={c.name}
                  className="h-7 w-7 rounded-full ring-1 ring-border ring-offset-2 ring-offset-card"
                  style={{ background: c.hex, zIndex: BRAND_COLORS.length - i }}
                  title={`${c.name} ${c.hex}`}
                />
              ))}
              <span className="ml-1 font-mono text-[10px] text-muted-foreground/60">{PRIMARY_HEX}</span>
            </div>
          </div>

          <div className="mx-4 my-3.5 h-px bg-border" />

          {/* Typography */}
          <div className="px-4">
            <p className="mb-2.5 text-[9px] font-semibold uppercase tracking-widest text-muted-foreground/50">Typography</p>
            <div className="flex items-stretch gap-4">
              <div className="flex flex-1 items-center gap-3">
                <span
                  className="text-[38px] font-bold leading-none tracking-tight text-foreground"
                  style={{ fontFamily: FONTS.headlineFont }}
                >
                  Aa
                </span>
                <div>
                  <p className="text-[13px] font-semibold leading-tight text-foreground">{FONTS.headlineFont}</p>
                  <p className="text-[10px] text-muted-foreground">Headline · 600</p>
                </div>
              </div>
              {FONTS.headlineFont !== FONTS.bodyFont && (
                <>
                  <div className="w-px self-stretch bg-border" />
                  <div className="flex flex-1 items-center gap-3">
                    <span
                      className="text-[28px] font-medium leading-none text-foreground/40"
                      style={{ fontFamily: FONTS.bodyFont }}
                    >
                      Aa
                    </span>
                    <div>
                      <p className="text-[13px] font-medium leading-tight text-foreground/60">{FONTS.bodyFont}</p>
                      <p className="text-[10px] text-muted-foreground">Body · 400</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="mx-4 my-3.5 h-px bg-border" />

          {/* Style signals */}
          <div className="px-4">
            <p className="mb-2.5 text-[9px] font-semibold uppercase tracking-widest text-muted-foreground/50">Style</p>
            <div className="flex flex-wrap gap-1.5">
              {['8px radius', 'Linear icons', 'Glass elevation'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[10px] font-medium text-foreground/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mx-4 my-3.5 h-px bg-border" />

          {/* Brand tone */}
          <div className="px-4">
            <p className="mb-2.5 text-[9px] font-semibold uppercase tracking-widest text-muted-foreground/50">Brand tone</p>
            <div className="flex flex-wrap gap-1.5">
              {BRAND_TONE.map((tone) => (
                <span
                  key={tone}
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                  style={{ background: `${PRIMARY_HEX}15`, color: PRIMARY_HEX }}
                >
                  {tone}
                </span>
              ))}
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-between mt-4 px-4 py-3.5">
            <Button variant="ghost" size="sm" className="gap-1.5 text-[13px]" onClick={onEditManually}>
              <HugeiconsIcon icon={Edit01Icon} size={12} />
              Edit manually
            </Button>
            <Button size="sm" className="gap-1.5 bg-foreground text-[13px] text-background hover:bg-foreground/90" onClick={onStartCreating}>
              Start creating
              <HugeiconsIcon icon={ArrowRight01Icon} size={12} />
            </Button>
          </div>

        </div>
      </div>
    </div>
  )
}
