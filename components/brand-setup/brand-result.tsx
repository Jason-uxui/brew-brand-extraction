'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowRight01Icon,
  Edit01Icon,
  CheckmarkCircle01Icon,
  Link01Icon,
  InstagramIcon,
  LinkedinIcon,
  Layout01Icon,
  CogIcon,
  MagicWand01Icon,
} from '@hugeicons/core-free-icons'
import type { IconSvgElement } from '@hugeicons/react'
import { Button } from '@/components/ui/button'
import { FakeBrowser } from './fake-browser'

const COLORS = [
  { name: 'Primary',   hex: '#5E6AD2', shades: ['#eef0fb','#d3d7f5','#b5bbee','#8d95e4','#5e6ad2','#4a56c0','#37429e','#252f8c','#151f6a','#080f4a'] },
  { name: 'Secondary', hex: '#8B93E3', shades: ['#f2f3fd','#e0e2f9','#c8ccf4','#adb4ed','#8b93e3','#7079d0','#5560bd','#3c47a8','#263091','#131a7a'] },
  { name: 'Tertiary',  hex: '#A5B4FC', shades: ['#f5f7ff','#eaedff','#d5dbff','#bec8fe','#a5b4fc','#8a9bf0','#6f82e4','#5469d8','#3950c6','#2039b4'] },
  { name: 'Neutral',   hex: '#111118', shades: ['#f5f5f6','#e8e8ea','#d0d0d4','#aaaaaf','#777780','#55555f','#3a3a44','#252530','#18181c','#111118'] },
]

const ALPHABET_PAIRS = ['Aa','Bb','Cc','Dd','Ee','Ff','Gg','Hh','Ii','Jj','Kk','Ll','Mm','Nn','Oo','Pp','Qq','Rr','Ss','Tt','Uu','Vv','Ww','Xx','Yy','Zz']

/* ─── Shared primitives ─── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50">{children}</p>
}

function Block({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-border bg-card p-4 ${className ?? ''}`}>{children}</div>
}

function BlockHeader({ icon, title, right }: { icon: IconSvgElement; title: string; right?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/15">
          <HugeiconsIcon icon={icon} size={13} className="text-primary" />
        </div>
        <span className="text-[13px] font-semibold text-foreground">{title}</span>
      </div>
      {right && <div className="text-[11px] font-medium text-primary">{right}</div>}
    </div>
  )
}

/* ─── Spacing ruler glyph ─── */
function RulerGlyph() {
  return (
    <svg width="20" height="8" viewBox="0 0 20 8" fill="none" className="mx-auto mt-0.5 opacity-40">
      <line x1="0" y1="4" x2="20" y2="4" stroke="currentColor" strokeWidth="1"/>
      <line x1="0" y1="1" x2="0" y2="7" stroke="currentColor" strokeWidth="1"/>
      <line x1="20" y1="1" x2="20" y2="7" stroke="currentColor" strokeWidth="1"/>
    </svg>
  )
}

interface Props {
  domain: string
  onEditManually: () => void
  onStartCreating: () => void
}

export function BrandResult({ domain, onEditManually, onStartCreating }: Props) {
  const raw = domain
    ? domain.replace(/\.(com|io|co|net|org|app).*/, '').replace(/^www\./, '')
    : 'Acme'
  const name = raw.charAt(0).toUpperCase() + raw.slice(1)

  return (
    <div className="flex h-full">
      {/* Left: browser */}
      <div className="w-3/5 shrink-0 border-r border-border">
        <FakeBrowser domain={domain} currentStep={5} />
      </div>

      {/* Right: extracted brand data */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <div className="flex h-13 shrink-0 items-center justify-between border-b border-border px-5">
          <div className="flex items-center gap-2">
            <HugeiconsIcon icon={CheckmarkCircle01Icon} size={14} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Brand extracted</span>
          </div>
          <Button variant="ghost" size="sm" className="h-7 gap-1.5 text-xs text-muted-foreground" onClick={onEditManually}>
            <HugeiconsIcon icon={Edit01Icon} size={12} />
            Edit manually
          </Button>
        </div>

        {/* Scrollable blocks */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4">

          {/* ── Logo ── */}
          <Block>
            <SectionLabel>Logo</SectionLabel>
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-xl font-bold text-white" style={{ background: '#5e6ad2' }}>
                {name.charAt(0)}
              </div>
              <div>
                <p className="text-[15px] font-semibold tracking-tight text-foreground">{name}</p>
                <p className="mt-0.5 text-[12px] text-muted-foreground">Build better products, ship faster.</p>
                <span className="mt-1.5 inline-block rounded border border-border bg-background px-2 py-0.5 text-[10px] text-muted-foreground/60">
                  Wordmark detected
                </span>
              </div>
            </div>
          </Block>

          {/* ── Colors ── */}
          <div>
            <SectionLabel>Colors</SectionLabel>
            <div className="grid grid-cols-2 gap-2">
              {COLORS.map((color) => (
                <div key={color.name} className="overflow-hidden rounded-xl border border-border">
                  <div className="flex h-20 items-end justify-between px-3 py-2.5" style={{ background: color.hex }}>
                    <span className="text-[12px] font-medium text-white/90">{color.name}</span>
                    <span className="font-mono text-[10px] text-white/70">{color.hex}</span>
                  </div>
                  <div className="flex h-5">
                    {color.shades.map((s) => <div key={s} className="flex-1" style={{ background: s }} />)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Typography ── */}
          <div>
            <SectionLabel>Typography</SectionLabel>
            <div className="overflow-hidden rounded-xl border border-border">
              <div className="grid grid-cols-2">
                <div className="flex flex-col justify-between bg-card p-4">
                  <div className="mb-3 grid w-fit grid-cols-2 gap-1">
                    {[...Array(4)].map((_, i) => <div key={i} className="h-2 w-2 rounded-full bg-[#5e6ad2]" />)}
                  </div>
                  <div>
                    <div className="mb-3 grid grid-cols-2 gap-x-3">
                      <div>
                        <p className="text-[10px] font-medium text-foreground/70">Heading</p>
                        <p className="mt-0.5 text-[9px] leading-relaxed text-muted-foreground">Geist · 600 / -0.025em</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-medium text-foreground/70">Body</p>
                        <p className="mt-0.5 text-[9px] leading-relaxed text-muted-foreground">Geist · 400 / 20px</p>
                      </div>
                    </div>
                    <p className="text-[32px] font-semibold leading-none tracking-tight text-foreground">Geist</p>
                  </div>
                </div>
                <div className="border-l border-border bg-background/40 p-4">
                  <p className="mb-2 text-right text-[10px] font-medium text-muted-foreground/50">Letters</p>
                  <div className="grid grid-cols-4 gap-x-1 gap-y-0.5">
                    {ALPHABET_PAIRS.map((p) => <span key={p} className="text-center text-[11px] font-semibold text-foreground/70">{p}</span>)}
                  </div>
                  <p className="mb-1.5 mt-3 text-right text-[10px] font-medium text-muted-foreground/50">Numbers</p>
                  <div className="grid grid-cols-5 gap-x-1">
                    {['01','02','03','04','05','06','07','08','09'].map((n) => <span key={n} className="text-center text-[11px] font-semibold text-foreground/70">{n}</span>)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Buttons ── */}
          <Block>
            <BlockHeader icon={Layout01Icon} title="Buttons" right="6 styles" />
            <p className="mb-3 text-[11px] text-muted-foreground/50">Platform</p>
            <div className="flex flex-col gap-3">
              {/* Small */}
              <div className="flex items-center">
                <div className="inline-flex items-center rounded-lg border border-border bg-secondary px-4 py-2 text-[13px] font-medium text-foreground">
                  Deploy Now
                </div>
              </div>
              {/* With badge */}
              <div className="flex items-center">
                <div className="inline-flex items-center gap-3 rounded-xl border border-border bg-secondary px-4 py-2.5 text-[13px] text-muted-foreground">
                  Deployments
                  <span className="rounded-md border border-primary/40 bg-primary/15 px-2 py-0.5 text-[11px] text-primary">Active</span>
                </div>
              </div>
              {/* Large primary */}
              <div className="flex items-center">
                <div className="inline-flex items-center rounded-xl bg-foreground px-6 py-3 text-[14px] font-semibold text-background">
                  Initialize Project
                </div>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2 border-t border-border pt-3">
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-muted-foreground/50">Overview</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-muted-foreground/50">Resources</span>
                <span className="text-[12px] text-muted-foreground/35">24</span>
              </div>
            </div>
          </Block>

          {/* ── Spacing ── */}
          <Block>
            <BlockHeader icon={MagicWand01Icon} title="Spacing" />

            {/* Visual annotation preview */}
            <div className="relative mb-4 overflow-hidden rounded-lg border border-border bg-background p-4">
              {/* Vertical grid lines */}
              <div className="pointer-events-none absolute inset-0 flex justify-around opacity-20">
                {[...Array(6)].map((_, i) => <div key={i} className="w-px bg-primary" />)}
              </div>
              {/* Annotations */}
              <div className="relative flex flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <span className="rounded bg-primary px-1 py-0.5 text-[8px] font-medium text-primary-foreground">12px</span>
                  <span className="text-[8px] font-bold uppercase tracking-widest text-muted-foreground">Eyebrow</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="rounded bg-primary px-1 py-0.5 text-[8px] font-medium text-primary-foreground">6px</span>
                  <span className="text-[15px] font-bold tracking-tight text-foreground">Title block</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="rounded bg-primary px-1 py-0.5 text-[8px] font-medium text-primary-foreground">8px</span>
                  <span className="text-[11px] leading-snug text-muted-foreground">Description copy reflects measured line length, icon offset, and CTA spacing.</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="rounded bg-primary px-1 py-0.5 text-[8px] font-medium text-primary-foreground">8px</span>
                  <div className="flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-primary-foreground">
                    CTA button <span>→</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Scale */}
            <p className="mb-2 text-[11px] font-medium text-foreground/70">Scale</p>
            <div className="mb-4 flex gap-2">
              {['1px','4px','32px','48px','64px'].map((v) => (
                <div key={v} className="flex flex-1 flex-col items-start rounded-lg border border-border bg-background px-2 py-2">
                  <span className="text-[10px] font-medium text-foreground">{v}</span>
                  <RulerGlyph />
                </div>
              ))}
            </div>

            {/* Gaps */}
            <p className="mb-2 text-[11px] font-medium text-foreground/70">Gaps</p>
            <div className="mb-4 flex gap-2">
              {['2px','6px','8px'].map((v) => (
                <div key={v} className="flex flex-1 flex-col items-start rounded-lg border border-border bg-background px-2 py-2">
                  <span className="text-[10px] font-medium text-foreground">{v}</span>
                  <RulerGlyph />
                </div>
              ))}
            </div>

            {/* Card Padding */}
            <p className="mb-2 text-[11px] font-medium text-foreground/70">Card Padding</p>
            <div className="flex gap-2">
              {['8px','9px','12px'].map((v) => (
                <div key={v} className="flex flex-1 flex-col items-start rounded-lg border border-border bg-background px-2 py-2">
                  <span className="text-[10px] font-medium text-foreground">{v}</span>
                  <RulerGlyph />
                </div>
              ))}
            </div>
          </Block>

          {/* ── Shapes ── */}
          <Block>
            <BlockHeader icon={CogIcon} title="Shapes" />
            <p className="mb-4 text-[12px] leading-relaxed text-muted-foreground">
              Shapes rely on a tight radius system anchored by 8px and scaled across cards, buttons, and supporting surfaces.
            </p>

            <p className="mb-2 text-[11px] font-medium text-foreground/70">Radius family</p>
            <div className="mb-4 flex gap-2">
              {['4px','8px','12px','16px'].map((r) => (
                <span key={r} className="rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-medium text-foreground">
                  {r}
                </span>
              ))}
            </div>

            <p className="mb-2 text-[11px] font-medium text-foreground/70">Icon sets</p>
            <div className="mb-4">
              <span className="rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-medium text-foreground">HugeIcons</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Primary Radius', value: '8px' },
                { label: 'Icon Treatment', value: 'Linear' },
                { label: 'Icon Sets',      value: 'HugeIcons' },
                { label: 'Elevation',      value: 'Glass' },
              ].map((item) => (
                <div key={item.label} className="rounded-lg border border-border bg-background px-3 py-2.5">
                  <p className="text-[9px] font-semibold uppercase tracking-widest text-muted-foreground/50">{item.label}</p>
                  <p className="mt-1 text-[13px] font-medium text-foreground">{item.value}</p>
                </div>
              ))}
            </div>
          </Block>

          {/* ── Bio ── */}
          <Block>
            <SectionLabel>Bio</SectionLabel>
            <p className="text-[13px] leading-relaxed text-foreground/80">
              {name} is a modern SaaS platform built for product teams who want to move fast without breaking things. We provide the tools, workflows, and collaboration layer that turns ideas into shipped features.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['SaaS','Product Tools','B2B','Developer Tools'].map((tag) => (
                <span key={tag} className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] text-muted-foreground">{tag}</span>
              ))}
            </div>
          </Block>

          {/* ── Target Audience ── */}
          <Block>
            <SectionLabel>Target Audience</SectionLabel>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Product Managers', desc: 'Own roadmap and delivery' },
                { label: 'Engineering Teams', desc: 'Building and shipping features' },
                { label: 'Startup Founders', desc: 'Moving fast with small teams' },
                { label: 'Design Teams', desc: 'Collaborating on product UX' },
              ].map((a) => (
                <div key={a.label} className="rounded-lg border border-border bg-background px-3 py-2.5">
                  <p className="text-[12px] font-medium text-foreground">{a.label}</p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground/60">{a.desc}</p>
                </div>
              ))}
            </div>
          </Block>

          {/* ── Products & Services ── */}
          <Block>
            <SectionLabel>Products &amp; Services</SectionLabel>
            <div className="flex flex-col gap-2">
              {[
                { name: 'Project Board', desc: 'Kanban and sprint planning for teams' },
                { name: 'Design Handoff', desc: 'Sync Figma designs to dev in one click' },
                { name: 'Analytics Dashboard', desc: 'Real-time metrics on feature adoption' },
                { name: 'Team Workspace', desc: 'Docs, threads, and decisions in one place' },
              ].map((p, i) => (
                <div key={p.name} className="flex items-start gap-3 rounded-lg border border-border bg-background px-3 py-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary/10 text-[10px] font-semibold text-primary">{i + 1}</span>
                  <div>
                    <p className="text-[12px] font-medium text-foreground">{p.name}</p>
                    <p className="text-[11px] text-muted-foreground/60">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Block>

          {/* ── Images ── */}
          <Block>
            <SectionLabel>Images</SectionLabel>
            <div className="grid grid-cols-4 gap-2">
              {[{ bg: '#1a1a2e', label: 'Hero' }, { bg: '#2d2d42', label: 'Dashboard' }, { bg: '#3a3a55', label: 'Team' }, { bg: '#252540', label: 'Product' }].map((img) => (
                <div key={img.label} className="overflow-hidden rounded-lg border border-border">
                  <div className="h-14 w-full" style={{ background: img.bg }} />
                  <p className="py-1.5 text-center text-[10px] text-muted-foreground/50">{img.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground/40">4 images detected from website</p>
          </Block>

          {/* ── Links ── */}
          <Block>
            <SectionLabel>Links</SectionLabel>
            <div className="flex flex-col gap-2">
              {[
                { icon: Link01Icon, label: 'Website', url: `https://${domain || 'yourcompany.com'}` },
                { icon: InstagramIcon, label: 'Instagram', url: `instagram.com/${raw.toLowerCase()}` },
                { icon: LinkedinIcon, label: 'LinkedIn', url: `linkedin.com/company/${raw.toLowerCase()}` },
              ].map((link) => (
                <div key={link.label} className="flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-2.5">
                  <HugeiconsIcon icon={link.icon} size={13} className="shrink-0 text-muted-foreground/50" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium text-foreground/60">{link.label}</p>
                    <p className="truncate font-mono text-[11px] text-muted-foreground/40">{link.url}</p>
                  </div>
                </div>
              ))}
            </div>
          </Block>

        </div>

        {/* Footer */}
        <div className="flex h-14 shrink-0 items-center justify-between border-t border-border px-5">
          <p className="text-[11px] text-muted-foreground/40">Review before continuing</p>
          <Button className="h-9 gap-1.5 text-[13px]" onClick={onStartCreating}>
            Start creating
            <HugeiconsIcon icon={ArrowRight01Icon} size={13} />
          </Button>
        </div>
      </div>
    </div>
  )
}
