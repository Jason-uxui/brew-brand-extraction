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

const THEMES = [
  { id: 'clean',   name: 'Clean',   desc: 'Minimal, white space',   colors: ['#FFFFFF', '#F5F5F5', '#1A1A1A'] },
  { id: 'bold',    name: 'Bold',    desc: 'Strong contrast',        colors: ['#1A1A1A', '#F97316', '#FFFFFF'] },
  { id: 'soft',    name: 'Soft',    desc: 'Muted, approachable',    colors: ['#F8F4EF', '#E8E0D8', '#4A4A4A'] },
  { id: 'vibrant', name: 'Vibrant', desc: 'Energetic, colorful',    colors: ['#6366F1', '#EC4899', '#FBBF24'] },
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
  const [selectedTheme, setTheme]       = useState<string>('clean')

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
          {domain && (
            <>
              <span className="text-border">·</span>
              <span className="font-mono text-[12px]">{domain}</span>
            </>
          )}
        </div>
        <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground" onClick={onFinish}>
          Skip for now
        </Button>
      </div>

      {/* Body */}
      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <aside className="flex w-50 shrink-0 flex-col border-r border-border bg-card/50 py-5">
          <div className="mb-3 border-b border-border px-5 pb-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.06em] text-muted-foreground/50">Setup steps</p>
          </div>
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
                    !active && !done && 'text-muted-foreground/50 hover:bg-background/40 hover:text-muted-foreground',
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
        <main className="flex flex-1 flex-col overflow-y-auto">
          <div className="mx-auto w-full max-w-xl px-8 py-8">
            {activeStep === 'upload' && <UploadStep />}
            {activeStep === 'theme'  && <ThemeStep selected={selectedTheme} onSelect={setTheme} />}
            {activeStep === 'images' && <ImagesStep />}
            {activeStep === 'links'  && <LinksStep domain={domain} />}
            {activeStep === 'custom' && <CustomStep />}
          </div>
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

/* ─── Step: Theme ─── */
function ThemeStep({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <div>
      <h2 className="mb-1.5 text-[18px] font-medium tracking-tight text-foreground">Choose a theme</h2>
      <p className="mb-7 text-[13px] leading-relaxed text-muted-foreground">
        Pick a visual direction for your brand. You can always customize further.
      </p>
      <div className="grid grid-cols-2 gap-3">
        {THEMES.map((theme) => (
          <button
            key={theme.id}
            onClick={() => onSelect(theme.id)}
            className={cn(
              'rounded-xl border p-4 text-left transition-all',
              selected === theme.id
                ? 'border-primary bg-primary/8 ring-2 ring-primary/20'
                : 'border-border bg-card hover:border-border/60',
            )}
          >
            <div className="mb-3 flex h-12 items-center justify-center gap-2 rounded-md border border-border/30" style={{ background: theme.colors[0] }}>
              {theme.colors.map((c, i) => (
                <div key={i} className="h-5 w-5 rounded-full border border-white/10" style={{ background: c }} />
              ))}
            </div>
            <p className="text-[13px] font-medium text-foreground">{theme.name}</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground/60">{theme.desc}</p>
          </button>
        ))}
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
