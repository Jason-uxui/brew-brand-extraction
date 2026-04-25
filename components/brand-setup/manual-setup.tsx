'use client'

import { useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Upload04Icon,
  ColorsIcon,
  Image01Icon,
  Link01Icon,
  Edit01Icon,
  Tick01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  CheckmarkCircle01Icon,
  Layout01Icon,
} from '@hugeicons/core-free-icons'
import type { IconSvgElement } from '@hugeicons/react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type StepId = 'upload' | 'theme' | 'images' | 'links' | 'custom'

interface Step {
  id: StepId
  label: string
  icon: IconSvgElement
}

const STEPS: Step[] = [
  { id: 'upload', label: 'Upload assets', icon: Upload04Icon },
  { id: 'theme',  label: 'Theme',         icon: ColorsIcon },
  { id: 'images', label: 'Images',        icon: Image01Icon },
  { id: 'links',  label: 'Links',         icon: Link01Icon },
  { id: 'custom', label: 'Brand voice',   icon: Edit01Icon },
]


function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

const EXT_COLOR: Record<string, string> = {
  pdf:  'text-red-400',
  svg:  'text-violet-400',
  png:  'text-blue-400',
  jpg:  'text-blue-400',
  jpeg: 'text-blue-400',
  webp: 'text-sky-400',
  md:   'text-emerald-400',
  txt:  'text-yellow-400',
}

interface Props {
  domain: string
  onFinish: () => void
}

export function ManualSetup({ domain, onFinish }: Props) {
  const [activeStep, setActiveStep]     = useState<StepId>('upload')
  const [completedSteps, setCompleted]  = useState<Set<StepId>>(new Set())

  const stepIndex = STEPS.findIndex((s) => s.id === activeStep)

  const goNext = () => {
    setCompleted((prev) => new Set([...prev, activeStep]))
    const next = STEPS[stepIndex + 1]
    if (next) setActiveStep(next.id)
    else onFinish()
  }

  const goBack = () => {
    const prev = STEPS[stepIndex - 1]
    if (prev) setActiveStep(prev.id)
  }

  return (
    <div className="flex h-full flex-col">
      {/* Topbar */}
      <div className="flex h-13 shrink-0 items-center justify-between border-b border-border px-6">
        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <HugeiconsIcon icon={Edit01Icon} size={14} />
          <span>Manual setup</span>
        </div>
        <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground" onClick={onFinish}>
          Skip for now
        </Button>
      </div>

      {/* Body */}
      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <aside className="flex w-50 shrink-0 flex-col py-5">
          <nav className="flex flex-col gap-0.5 px-2">
            {STEPS.map((step, i) => {
              const done   = completedSteps.has(step.id)
              const active = step.id === activeStep
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={cn(
                    'group relative flex items-center gap-2.5 rounded-md px-3 py-2.5 text-left text-[13px] transition-colors',
                    active  && 'bg-background text-foreground font-medium',
                    !active &&  done && 'text-muted-foreground hover:bg-background/60',
                    !active && !done && 'text-muted-foreground hover:bg-muted/50 hover:text-muted-foreground',
                  )}
                >
                  {active && <span className="absolute bottom-1 left-0 top-1 w-0.5 rounded-r-full bg-primary" />}
                  <div className={cn(
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-medium transition-all',
                    done  && 'border-primary bg-primary text-primary-foreground',
                    active && !done && 'border-primary text-primary',
                    !active && !done && 'border-border text-muted-foreground/40',
                  )}>
                    {done ? <HugeiconsIcon icon={Tick01Icon} size={10} /> : <span>{i + 1}</span>}
                  </div>
                  {step.label}
                </button>
              )
            })}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex flex-1 flex-col overflow-hidden">
          {activeStep === 'theme' ? (
            <ThemeStep />
          ) : (
            <div className="mx-auto w-full max-w-xl overflow-y-auto px-8 py-8">
              {activeStep === 'upload' && <UploadStep />}
              {activeStep === 'images' && <ImagesStep />}
              {activeStep === 'links'  && <LinksStep domain={domain} />}
              {activeStep === 'custom' && <CustomStep />}
            </div>
          )}
        </main>
      </div>

      {/* Bottom nav */}
      <div className="flex shrink-0 items-center justify-between border-t border-border px-6 py-4">
        <Button variant="ghost" className="h-9 gap-1.5 text-[13px]" onClick={goBack} disabled={stepIndex === 0}>
          <HugeiconsIcon icon={ArrowLeft01Icon} size={13} />
          Back
        </Button>
        <div className="flex items-center gap-1.5">
          {STEPS.map((s) => (
            <span key={s.id} className={cn(
              'h-1.5 rounded-full transition-all duration-300',
              s.id === activeStep ? 'w-4 bg-primary' : 'w-1.5 bg-border',
              completedSteps.has(s.id) && s.id !== activeStep && 'bg-primary/40',
            )} />
          ))}
        </div>
        <Button className="h-9 gap-1.5 text-[13px]" onClick={goNext}>
          {stepIndex === STEPS.length - 1 ? (
            <><HugeiconsIcon icon={CheckmarkCircle01Icon} size={13} />Finish setup</>
          ) : (
            <>Continue<HugeiconsIcon icon={ArrowRight01Icon} size={13} /></>
          )}
        </Button>
      </div>
    </div>
  )
}

/* ─── Step: Upload assets ─── */
interface AssetFile {
  id: string
  file: File
  preview?: string  // object URL for images
}

function UploadStep() {
  const [assets, setAssets]   = useState<AssetFile[]>([])
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const addFiles = (fileList: FileList | null) => {
    if (!fileList) return
    const next: AssetFile[] = Array.from(fileList).map((file) => ({
      id: `${file.name}-${file.lastModified}`,
      file,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
    }))
    setAssets((prev) => {
      const ids = new Set(prev.map((a) => a.id))
      return [...prev, ...next.filter((a) => !ids.has(a.id))]
    })
  }

  const remove = (id: string) => {
    setAssets((prev) => {
      const target = prev.find((a) => a.id === id)
      if (target?.preview) URL.revokeObjectURL(target.preview)
      return prev.filter((a) => a.id !== id)
    })
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    addFiles(e.dataTransfer.files)
  }

  const ext = (file: File) => file.name.split('.').pop()?.toLowerCase() ?? ''

  return (
    <div>
      <h2 className="mb-1.5 text-[18px] font-medium tracking-tight text-foreground">Upload brand assets</h2>
      <p className="mb-7 text-[13px] leading-relaxed text-muted-foreground">
        Add your logo, brand guidelines, fonts, or any other brand assets. We support PDF, SVG, PNG, and Markdown.
      </p>

      {/* Hidden input */}
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,.svg,.png,.jpg,.jpeg,.webp,.md,.txt"
        className="hidden"
        onChange={(e) => addFiles(e.target.files)}
      />

      {/* Drop zone */}
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          'mb-4 cursor-pointer rounded-2xl border border-dashed px-6 py-10 text-center transition-all',
          dragging
            ? 'border-primary bg-primary/8 scale-[1.01]'
            : 'border-border bg-card/40 hover:border-primary/50 hover:bg-primary/5',
        )}
      >
        <div className={cn(
          'mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl border transition-colors',
          dragging ? 'border-primary/50 bg-primary/15' : 'border-border bg-card',
        )}>
          <HugeiconsIcon icon={Upload04Icon} size={18} className={dragging ? 'text-primary' : 'text-muted-foreground'} />
        </div>
        <p className="mb-1 text-[13px] font-medium text-foreground">
          {dragging ? 'Drop to upload' : 'Drop files here or click to browse'}
        </p>
        <p className="text-[11px] text-muted-foreground/50">PDF, SVG, PNG, JPG, MD — up to 20 MB each</p>
      </div>

      {/* File list */}
      {assets.length > 0 && (
        <div className="flex flex-col gap-2">
          {assets.map((a) => {
            const e = ext(a.file)
            const color = EXT_COLOR[e] ?? 'text-muted-foreground/60'
            return (
              <div key={a.id} className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 transition-colors hover:border-border/60">
                {/* Thumbnail or ext badge */}
                {a.preview ? (
                  <img src={a.preview} alt="" className="h-9 w-9 shrink-0 rounded-md object-cover" />
                ) : (
                  <span className={cn('shrink-0 rounded-md border border-border bg-background px-2 py-1 font-mono text-[9px] font-bold uppercase', color)}>
                    {e}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] text-foreground">{a.file.name}</p>
                  <p className="text-[11px] text-muted-foreground/40">{formatSize(a.file.size)}</p>
                </div>
                <button onClick={() => remove(a.id)} className="ml-1 shrink-0 text-muted-foreground/25 transition-colors hover:text-muted-foreground">
                  <HugeiconsIcon icon={Cancel01Icon} size={13} />
                </button>
              </div>
            )
          })}
        </div>
      )}

      {assets.length === 0 && (
        <p className="text-center text-[11px] text-muted-foreground/30">No files uploaded yet</p>
      )}
    </div>
  )
}


/* ─── Step: Theme editor ─── */
interface ThemeTokens {
  primary: string
  background: string
  surface: string
  text: string
  textMuted: string
  border: string
  fontFamily: string
  fontSize: number
  fontWeight: number
  letterSpacing: string
  radius: number
  borderWidth: number
  spacing: 'compact' | 'normal' | 'relaxed'
}

interface BrandPreset {
  id: string
  name: string
  accent: string       // badge color
  tokens: ThemeTokens
}

const T = (
  primary: string, background: string, surface: string,
  text: string, textMuted: string, border: string,
  fontFamily: string, fontSize: number, fontWeight: number,
  letterSpacing: string, radius: number, borderWidth: number,
  spacing: ThemeTokens['spacing'],
): ThemeTokens => ({
  primary, background, surface, text, textMuted, border,
  fontFamily, fontSize, fontWeight, letterSpacing, radius, borderWidth, spacing,
})

const BRAND_PRESETS: BrandPreset[] = [
  { id: 'stripe',    name: 'Stripe',    accent: '#635BFF', tokens: T('#635BFF','#FFFFFF','#F6F9FC','#0A2540','#425466','#E0E6ED',"'Inter',sans-serif",14,400,'normal',4,1,'normal') },
  { id: 'supabase',  name: 'Supabase',  accent: '#3ECF8E', tokens: T('#3ECF8E','#1C1C1C','#2A2A2A','#EDEDED','#9B9B9B','#383838',"'Inter',sans-serif",14,400,'normal',8,1,'normal') },
  { id: 'linear',    name: 'Linear',    accent: '#5E6AD2', tokens: T('#5E6AD2','#0F0F0F','#1A1A1A','#F0F0F0','#888888','#252525',"'Inter',sans-serif",13,400,'-0.01em',6,1,'compact') },
  { id: 'vercel',    name: 'Vercel',    accent: '#000000', tokens: T('#000000','#FFFFFF','#FAFAFA','#000000','#666666','#EAEAEA','Geist,sans-serif',14,400,'normal',5,1,'normal') },
  { id: 'clerk',     name: 'Clerk',     accent: '#7C3AED', tokens: T('#7C3AED','#FFFFFF','#F9F9FB','#111827','#6B7280','#E5E7EB',"'Inter',sans-serif",14,400,'normal',8,1,'normal') },
  { id: 'github',    name: 'GitHub',    accent: '#238636', tokens: T('#238636','#0D1117','#161B22','#E6EDF3','#8B949E','#30363D','-apple-system,sans-serif',14,400,'normal',6,1,'normal') },
  { id: 'notion',    name: 'Notion',    accent: '#2EAADC', tokens: T('#2EAADC','#FFFFFF','#F7F6F3','#1A1A1A','#9B9A97','#E9E9E9',"Georgia,serif",15,400,'normal',3,1,'relaxed') },
  { id: 'figma',     name: 'Figma',     accent: '#18A0FB', tokens: T('#18A0FB','#1E1E1E','#2C2C2C','#E0E0E0','#ABABAB','#383838',"'Inter',sans-serif",12,400,'normal',2,1,'compact') },
  { id: 'custom',    name: 'Custom',    accent: '#5E6AD2', tokens: T('#5E6AD2','#FFFFFF','#F5F5F6','#111118','#777780','#E8E8EA','Geist,sans-serif',14,400,'normal',8,1,'normal') },
]

const FONTS = [
  { label: 'Geist',        value: 'Geist,sans-serif' },
  { label: 'Inter',        value: "'Inter',sans-serif" },
  { label: 'Plus Jakarta', value: "'Plus Jakarta Sans',sans-serif" },
  { label: 'Playfair',     value: "'Playfair Display',serif" },
  { label: 'DM Mono',      value: "'DM Mono',monospace" },
]

const SPACING_PAD: Record<ThemeTokens['spacing'], string> = {
  compact: '14px 18px',
  normal:  '22px 26px',
  relaxed: '32px 36px',
}

function hexLuma(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return (r * 299 + g * 587 + b * 114) / 1000
}

type ButtonVariantKey = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'

interface ButtonVariant {
  bg: string
  text: string
  border: string
}

type ButtonTokens = Record<ButtonVariantKey, ButtonVariant>

function deriveButtonTokens(t: ThemeTokens): ButtonTokens {
  const primaryText = hexLuma(t.primary) > 160 ? '#000000' : '#ffffff'
  return {
    primary:     { bg: t.primary,    text: primaryText, border: t.primary },
    secondary:   { bg: t.surface,    text: t.text,      border: t.border },
    outline:     { bg: t.background, text: t.text,      border: t.border },
    ghost:       { bg: t.background, text: t.text,      border: t.background },
    destructive: { bg: '#ef4444',    text: '#ffffff',   border: '#ef4444' },
  }
}

/* Color pill matching Zed/Codex style */
function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const light = hexLuma(value) > 160
  return (
    <div className="flex items-center justify-between border-b border-border/50 py-3 last:border-b-0">
      <span className="text-[13px] text-foreground/80">{label}</span>
      <label
        className="relative flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5"
        style={{ background: value, minWidth: 148 }}
      >
        <div
          className="h-4 w-4 shrink-0 rounded-full border-2"
          style={{ borderColor: light ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.25)', background: value }}
        />
        <span
          className="font-mono text-[12px] font-medium tracking-wide"
          style={{ color: light ? '#000' : '#fff' }}
        >
          {value.toUpperCase()}
        </span>
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </label>
    </div>
  )
}

function FontRow({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const label = FONTS.find((f) => f.value === value)?.label ?? 'Custom'
  return (
    <div className="flex items-center justify-between border-b border-border/50 py-3 last:border-b-0">
      <span className="text-[13px] text-foreground/80">UI font</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-border bg-secondary px-3 py-1.5 text-[12px] text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        style={{ fontFamily: value, minWidth: 148 }}
      >
        {FONTS.map((f) => (
          <option key={f.value} value={f.value} style={{ fontFamily: f.value }}>{f.label}</option>
        ))}
      </select>
    </div>
  )
}

function SliderRow({ label, value, min, max, unit, onChange }: {
  label: string; value: number; min: number; max: number; unit: string; onChange: (v: number) => void
}) {
  return (
    <div className="flex items-center justify-between border-b border-border/50 py-3 last:border-b-0">
      <span className="text-[13px] text-foreground/80">{label}</span>
      <div className="flex items-center gap-3" style={{ minWidth: 148 }}>
        <input
          type="range" min={min} max={max} value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="flex-1 accent-primary"
        />
        <span className="w-8 text-right font-mono text-[12px] text-muted-foreground">{value}{unit}</span>
      </div>
    </div>
  )
}

function ToggleRow({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between border-b border-border/50 py-3 last:border-b-0">
      <span className="text-[13px] text-foreground/80">{label}</span>
      <button
        onClick={() => onChange(!value)}
        className={cn(
          'relative h-6 w-11 rounded-full transition-colors',
          value ? 'bg-primary' : 'bg-border',
        )}
      >
        <span className={cn(
          'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform',
          value ? 'left-5' : 'left-0.5',
        )} />
      </button>
    </div>
  )
}

const BUTTON_VARIANT_LIST: { key: ButtonVariantKey; label: string }[] = [
  { key: 'primary',     label: 'Primary' },
  { key: 'secondary',   label: 'Secondary' },
  { key: 'outline',     label: 'Outline' },
  { key: 'ghost',       label: 'Ghost' },
  { key: 'destructive', label: 'Destructive' },
]

function ButtonsSection({ tokens, onChange }: {
  tokens: ButtonTokens
  onChange: (variant: ButtonVariantKey, field: keyof ButtonVariant, value: string) => void
}) {
  const [active, setActive] = useState<ButtonVariantKey>('primary')
  const v = tokens[active]

  return (
    <div className="mt-4 border-t border-border/50 pt-3">
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/40">Buttons</p>
      <div className="mb-1 flex flex-wrap gap-1">
        {BUTTON_VARIANT_LIST.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={cn(
              'rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors',
              active === key
                ? 'bg-secondary text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <ColorRow label="Background" value={v.bg}     onChange={(val) => onChange(active, 'bg',     val)} />
      <ColorRow label="Text"       value={v.text}   onChange={(val) => onChange(active, 'text',   val)} />
      <ColorRow label="Border"     value={v.border} onChange={(val) => onChange(active, 'border', val)} />
    </div>
  )
}

/* Preset dropdown */
function PresetDropdown({
  presets, selected, onSelect,
}: {
  presets: BrandPreset[]
  selected: string
  onSelect: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const current = presets.find((p) => p.id === selected) ?? presets[0]

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-2.5 py-1.5 text-[12px] text-foreground transition-colors hover:bg-muted"
      >
        <div
          className="flex h-5 w-5 items-center justify-center rounded-md text-[9px] font-bold text-white"
          style={{ background: current.accent }}
        >
          Aa
        </div>
        <span>{current.name}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="text-muted-foreground">
          <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-9 z-20 w-52 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
            <div className="max-h-72 overflow-y-auto py-1">
              {presets.map((p) => (
                <button
                  key={p.id}
                  onClick={() => { onSelect(p.id); setOpen(false) }}
                  className={cn(
                    'flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-[13px] transition-colors hover:bg-muted',
                    selected === p.id && 'bg-muted',
                  )}
                >
                  <div
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[9px] font-bold text-white"
                    style={{ background: p.accent }}
                  >
                    Aa
                  </div>
                  <span className="flex-1 text-foreground">{p.name}</span>
                  {selected === p.id && (
                    <HugeiconsIcon icon={Tick01Icon} size={13} className="text-muted-foreground" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

function ThemeStep() {
  const [selectedPreset, setSelectedPreset] = useState('stripe')
  const [tokens, setTokens] = useState<ThemeTokens>(BRAND_PRESETS[0].tokens)
  const [buttonTokens, setButtonTokens] = useState<ButtonTokens>(() => deriveButtonTokens(BRAND_PRESETS[0].tokens))
  const [glassSidebar, setGlassSidebar] = useState(true)

  const set = <K extends keyof ThemeTokens>(k: K, v: ThemeTokens[K]) =>
    setTokens((t) => ({ ...t, [k]: v }))

  const setButton = (variant: ButtonVariantKey, field: keyof ButtonVariant, value: string) =>
    setButtonTokens((prev) => ({ ...prev, [variant]: { ...prev[variant], [field]: value } }))

  const applyPreset = (id: string) => {
    setSelectedPreset(id)
    const preset = BRAND_PRESETS.find((p) => p.id === id)
    if (preset) {
      setTokens(preset.tokens)
      setButtonTokens(deriveButtonTokens(preset.tokens))
    }
  }

  const copyTheme = () => {
    const css = Object.entries({
      '--brand-primary':    tokens.primary,
      '--brand-background': tokens.background,
      '--brand-surface':    tokens.surface,
      '--brand-text':       tokens.text,
      '--brand-muted':      tokens.textMuted,
      '--brand-border':     tokens.border,
      '--brand-radius':     `${tokens.radius}px`,
      '--brand-font':       tokens.fontFamily,
    }).map(([k, v]) => `  ${k}: ${v};`).join('\n')
    navigator.clipboard?.writeText(`:root {\n${css}\n}`)
  }

  const pad = SPACING_PAD[tokens.spacing]
  const cssVars = {
    '--t-primary':  tokens.primary,
    '--t-bg':       tokens.background,
    '--t-surface':  tokens.surface,
    '--t-text':     tokens.text,
    '--t-muted':    tokens.textMuted,
    '--t-border':   tokens.border,
    '--t-font':     tokens.fontFamily,
    '--t-size':     `${tokens.fontSize}px`,
    '--t-weight':   String(tokens.fontWeight),
    '--t-ls':       tokens.letterSpacing,
    '--t-r':        `${tokens.radius}px`,
    '--t-bw':       `${tokens.borderWidth}px`,
  } as React.CSSProperties

  return (
    <div className="flex h-full overflow-hidden">

      {/* ── Controls panel ── */}
      <div className="flex w-105 shrink-0 flex-col overflow-hidden border-r border-l border-border">

        {/* Header */}
        <div className="flex shrink-0 items-center justify-between px-4 py-3">
          <span className="text-[13px] text-muted-foreground">Theme</span>
          <div className="flex items-center gap-2">
            <button onClick={copyTheme} className="text-[12px] text-muted-foreground/60 transition-colors hover:text-foreground">
              Copy theme
            </button>
            <PresetDropdown presets={BRAND_PRESETS} selected={selectedPreset} onSelect={applyPreset} />
          </div>
        </div>

        {/* Token rows */}
        <div className="flex-1 overflow-y-auto px-4">

          {/* Colors group */}
          <div className="pt-3">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/40">Colors</p>
            <ColorRow label="Accent"     value={tokens.primary}    onChange={(v) => set('primary', v)} />
            <ColorRow label="Background" value={tokens.background} onChange={(v) => set('background', v)} />
            <ColorRow label="Surface"    value={tokens.surface}    onChange={(v) => set('surface', v)} />
            <ColorRow label="Foreground" value={tokens.text}       onChange={(v) => set('text', v)} />
            <ColorRow label="Muted"      value={tokens.textMuted}  onChange={(v) => set('textMuted', v)} />
            <ColorRow label="Border"     value={tokens.border}     onChange={(v) => set('border', v)} />
          </div>

          {/* Typography group */}
          <div className="mt-4 border-t border-border/50 pt-3">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/40">Typography</p>
            <FontRow value={tokens.fontFamily} onChange={(v) => set('fontFamily', v)} />
            <SliderRow label="Font size"   value={tokens.fontSize}   min={11} max={17} unit="px" onChange={(v) => set('fontSize', v)} />
            <SliderRow label="Font weight" value={tokens.fontWeight} min={300} max={700} unit=""  onChange={(v) => set('fontWeight', v)} />
          </div>

          {/* Shape group */}
          <div className="mt-4 border-t border-border/50 pt-3">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/40">Shape</p>
            <SliderRow label="Border radius" value={tokens.radius}      min={0}  max={24} unit="px" onChange={(v) => set('radius', v)} />
            <SliderRow label="Border width"  value={tokens.borderWidth} min={1}  max={3}  unit="px" onChange={(v) => set('borderWidth', v)} />
          </div>

          {/* Buttons group */}
          <div className="px-0 pb-2">
            <ButtonsSection tokens={buttonTokens} onChange={setButton} />
          </div>

          {/* Misc group */}
          <div className="mt-4 border-t border-border/50 pt-3 pb-4">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/40">Misc</p>
            <ToggleRow label="Glass surfaces" value={glassSidebar} onChange={setGlassSidebar} />
            <SliderRow label="Spacing"
              value={tokens.spacing === 'compact' ? 0 : tokens.spacing === 'normal' ? 1 : 2}
              min={0} max={2} unit=""
              onChange={(v) => set('spacing', v === 0 ? 'compact' : v === 1 ? 'normal' : 'relaxed')}
            />
          </div>
        </div>
      </div>

      {/* ── Live preview ── */}
      <div className="flex flex-1 flex-col overflow-y-auto bg-muted/10 p-8" style={cssVars}>
        <p className="mb-5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/40">Live preview</p>

        <div
          className="mx-auto w-full max-w-xs overflow-hidden shadow-2xl"
          style={{
            background: 'var(--t-bg)',
            border: `var(--t-bw) solid var(--t-border)`,
            borderRadius: 'var(--t-r)',
            fontFamily: 'var(--t-font)',
            fontSize: 'var(--t-size)',
            color: 'var(--t-text)',
          }}
        >
          {/* Header */}
          <div style={{ background: 'var(--t-primary)', padding: pad }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 26, height: 26, borderRadius: `calc(var(--t-r) * 0.6)`,
                background: 'rgba(255,255,255,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700, color: '#fff',
              }}>B</div>
              <span style={{ color: '#fff', fontWeight: 600 }}>Brew</span>
            </div>
          </div>

          {/* Body */}
          <div style={{ padding: pad }}>
            <p style={{ fontWeight: Number(tokens.fontWeight) + 200, fontSize: `calc(var(--t-size) + 2px)`, marginBottom: 8, letterSpacing: 'var(--t-ls)' }}>
              Your brand is ready 🎉
            </p>
            <p style={{ color: 'var(--t-muted)', lineHeight: 1.6, marginBottom: 18, fontSize: 'var(--t-size)' }}>
              Hi Sarah, we&apos;ve finished setting up your brand profile. Everything looks great.
            </p>

            <a style={{
              display: 'inline-block', background: 'var(--t-primary)', color: '#fff',
              padding: '9px 18px', borderRadius: 'var(--t-r)',
              fontWeight: 600, fontSize: 'var(--t-size)', marginBottom: 18,
            }}>
              View brand →
            </a>

            <div style={{ height: 'var(--t-bw)', background: 'var(--t-border)', marginBottom: 18 }} />

            {/* Summary card */}
            <div style={{
              background: 'var(--t-surface)',
              border: `var(--t-bw) solid var(--t-border)`,
              borderRadius: 'var(--t-r)',
              padding: '12px 14px', marginBottom: 18,
            }}>
              <p style={{ fontWeight: 600, marginBottom: 8 }}>Brand summary</p>
              {([
                ['Accent',  tokens.primary.toUpperCase()],
                ['Font',    FONTS.find(f => f.value === tokens.fontFamily)?.label ?? 'Custom'],
                ['Radius',  `${tokens.radius}px`],
                ['Spacing', tokens.spacing],
              ] as [string, string][]).map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ color: 'var(--t-muted)', fontSize: `calc(var(--t-size) - 1px)` }}>{k}</span>
                  <span style={{ fontWeight: 500, fontSize: `calc(var(--t-size) - 1px)` }}>{v}</span>
                </div>
              ))}
            </div>

            <p style={{ color: 'var(--t-muted)', fontSize: `calc(var(--t-size) - 2px)`, lineHeight: 1.5 }}>
              Questions? Reply to this email or visit our help center.
            </p>
          </div>

          {/* Footer */}
          <div style={{
            borderTop: `var(--t-bw) solid var(--t-border)`,
            padding: '10px 18px', background: 'var(--t-surface)',
            textAlign: 'center', color: 'var(--t-muted)',
            fontSize: `calc(var(--t-size) - 2px)`,
          }}>
            © 2025 Brew · <span style={{ textDecoration: 'underline', cursor: 'pointer' }}>Unsubscribe</span>
          </div>
        </div>

        {/* ── Button styles showcase ── */}
        <div className="mx-auto mt-6 w-full max-w-xs">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/40">Button styles</p>
          <div className="flex flex-wrap gap-2">
            {BUTTON_VARIANT_LIST.map(({ key, label }) => {
              const v = buttonTokens[key]
              return (
                <button
                  key={key}
                  style={{
                    background: v.bg,
                    color: v.text,
                    border: `var(--t-bw) solid ${v.border}`,
                    borderRadius: 'var(--t-r)',
                    padding: '7px 14px',
                    fontSize: 'var(--t-size)',
                    fontFamily: 'var(--t-font)',
                    fontWeight: key === 'primary' || key === 'destructive' ? 600 : 400,
                    cursor: 'default',
                  }}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}


/* ─── Step: Images ─── */
interface ImageFile {
  id: string
  file: File
  url: string
}

function ImagesStep() {
  const [images, setImages]     = useState<ImageFile[]>([])
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const addImages = (fileList: FileList | null) => {
    if (!fileList) return
    const next: ImageFile[] = Array.from(fileList)
      .filter((f) => f.type.startsWith('image/'))
      .map((file) => ({
        id: `${file.name}-${file.lastModified}`,
        file,
        url: URL.createObjectURL(file),
      }))
    setImages((prev) => {
      const ids = new Set(prev.map((img) => img.id))
      return [...prev, ...next.filter((img) => !ids.has(img.id))]
    })
  }

  const remove = (id: string) => {
    setImages((prev) => {
      const target = prev.find((img) => img.id === id)
      if (target) URL.revokeObjectURL(target.url)
      return prev.filter((img) => img.id !== id)
    })
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    addImages(e.dataTransfer.files)
  }

  return (
    <div>
      <h2 className="mb-1.5 text-[18px] font-medium tracking-tight text-foreground">Brand images</h2>
      <p className="mb-7 text-[13px] leading-relaxed text-muted-foreground">
        Upload photos, illustrations or visual assets that represent your brand style.
      </p>

      {/* Hidden input */}
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*"
        className="hidden"
        onChange={(e) => addImages(e.target.files)}
      />

      {/* Drop zone */}
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          'mb-5 cursor-pointer rounded-2xl border border-dashed px-6 py-8 text-center transition-all',
          dragging
            ? 'border-primary bg-primary/8 scale-[1.01]'
            : 'border-border bg-card/40 hover:border-primary/50 hover:bg-primary/5',
        )}
      >
        <div className={cn(
          'mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl border transition-colors',
          dragging ? 'border-primary/50 bg-primary/15' : 'border-border bg-card',
        )}>
          <HugeiconsIcon icon={Image01Icon} size={18} className={dragging ? 'text-primary' : 'text-muted-foreground'} />
        </div>
        <p className="mb-1 text-[13px] font-medium text-foreground">
          {dragging ? 'Drop images to upload' : 'Drop images here or click to browse'}
        </p>
        <p className="text-[11px] text-muted-foreground/50">PNG, JPG, WebP, SVG — up to 10 MB each</p>
      </div>

      {/* Image grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {images.map((img) => (
            <div key={img.id} className="group relative overflow-hidden rounded-xl border border-border bg-card">
              <img src={img.url} alt={img.file.name} className="aspect-square w-full object-cover" />
              {/* Hover overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-background/80 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <p className="max-w-full truncate px-2 text-center text-[11px] font-medium text-foreground">
                  {img.file.name}
                </p>
                <p className="text-[10px] text-muted-foreground/60">{formatSize(img.file.size)}</p>
                <button
                  onClick={() => remove(img.id)}
                  className="mt-1 flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] text-muted-foreground transition-colors hover:border-destructive/50 hover:text-destructive"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={11} />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {images.length === 0 && (
        <p className="text-center text-[11px] text-muted-foreground/30">No images uploaded yet</p>
      )}

      {images.length > 0 && (
        <p className="mt-3 text-[11px] text-muted-foreground/40">{images.length} image{images.length !== 1 ? 's' : ''} uploaded</p>
      )}
    </div>
  )
}

/* ─── Step: Links ─── */
function LinksStep({ domain }: { domain: string }) {
  const [values, setValues] = useState({
    website: domain ? `https://${domain}` : '',
    instagram: '',
    linkedin: '',
    twitter: '',
  })

  return (
    <div>
      <h2 className="mb-1.5 text-[18px] font-medium tracking-tight text-foreground">Brand links</h2>
      <p className="mb-7 text-[13px] leading-relaxed text-muted-foreground">
        Add your online presence so Brew can reference your brand consistently.
      </p>
      <div className="flex flex-col gap-4">
        {([
          { key: 'website',   label: 'Website',   placeholder: 'https://yourcompany.com' },
          { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/handle' },
          { key: 'linkedin',  label: 'LinkedIn',  placeholder: 'https://linkedin.com/company/...' },
          { key: 'twitter',   label: 'X / Twitter', placeholder: 'https://x.com/handle' },
        ] as const).map(({ key, label, placeholder }) => (
          <div key={key} className="flex flex-col gap-1.5">
            <label className="text-[12px] font-medium text-foreground/80">{label}</label>
            <div className="flex items-center rounded-lg border border-border bg-card transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
              <HugeiconsIcon icon={Link01Icon} size={13} className="ml-3.5 shrink-0 text-muted-foreground/40" />
              <input
                className="flex-1 bg-transparent px-2.5 py-2.5 text-[13px] text-foreground placeholder:text-muted-foreground/30 focus:outline-none"
                placeholder={placeholder}
                value={values[key]}
                onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value }))}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Step: Brand voice ─── */
function CustomStep() {
  const [tone, setTone]               = useState('')
  const [description, setDescription] = useState('')
  const [keywords, setKeywords]       = useState('')

  return (
    <div>
      <h2 className="mb-1.5 text-[18px] font-medium tracking-tight text-foreground">Brand voice</h2>
      <p className="mb-7 text-[13px] leading-relaxed text-muted-foreground">
        Describe how your brand communicates. This guides how Brew writes copy and captions.
      </p>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-[12px] font-medium text-foreground/80">Tone of voice</label>
          <input
            className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-[13px] text-foreground placeholder:text-muted-foreground/30 transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="e.g. Professional, friendly, direct, witty…"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[12px] font-medium text-foreground/80">Brand description</label>
          <textarea
            rows={5}
            className="w-full resize-none rounded-lg border border-border bg-card px-3.5 py-3 text-[13px] text-foreground placeholder:text-muted-foreground/30 transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="Describe your brand in a few sentences. What do you do, who do you serve, and what makes you different?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[12px] font-medium text-foreground/80">Keywords</label>
          <input
            className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-[13px] text-foreground placeholder:text-muted-foreground/30 transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="e.g. innovative, reliable, human, minimal, bold…"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
          />
          <p className="text-[11px] text-muted-foreground/40">Comma-separated words that define your brand personality.</p>
        </div>
      </div>
    </div>
  )
}
