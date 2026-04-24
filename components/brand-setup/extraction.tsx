'use client'

import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ScanIcon,
  ColorsIcon,
  Edit01Icon,
  MagicWand01Icon,
  CheckmarkCircle01Icon,
  Loading01Icon,
} from '@hugeicons/core-free-icons'
import type { IconSvgElement } from '@hugeicons/react'
import { cn } from '@/lib/utils'
import { FakeBrowser } from './fake-browser'

const STEPS: { label: string; sublabel: string; icon: IconSvgElement }[] = [
  { label: 'Scanning website', sublabel: 'Reading pages and structure', icon: ScanIcon },
  { label: 'Extracting colors', sublabel: 'Identifying palette and contrast', icon: ColorsIcon },
  { label: 'Analyzing typography', sublabel: 'Detecting fonts and hierarchy', icon: Edit01Icon },
  { label: 'Reading brand voice', sublabel: 'Understanding tone and style', icon: MagicWand01Icon },
  { label: 'Finalizing', sublabel: 'Building your brand profile', icon: CheckmarkCircle01Icon },
]

const STEP_DURATION = 1800

interface Props {
  domain: string
  onComplete: () => void
}

export function Extraction({ domain, onComplete }: Props) {
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    if (currentStep >= STEPS.length) {
      const t = setTimeout(onComplete, 700)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setCurrentStep((s) => s + 1), STEP_DURATION)
    return () => clearTimeout(t)
  }, [currentStep, onComplete])

  return (
    <div className="flex h-full">
      {/* ── Left: fake browser being scanned ── */}
      <div className="w-3/5 shrink-0 border-r border-border">
        <FakeBrowser domain={domain} currentStep={currentStep} />
      </div>

      {/* ── Right: progress panel ── */}
      <div className="flex flex-1 flex-col items-center justify-center px-12">
        {/* Label */}
        <p className="mb-6 text-[11px] font-medium uppercase tracking-widest text-muted-foreground/50">
          Extracting Brand
        </p>

        {/* Domain badge */}
        <div className="mb-10 flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-[13px] text-foreground">
          <span className="h-[7px] w-[7px] animate-pulse rounded-full bg-green-500" />
          <span className="font-mono">{domain || 'yourcompany.com'}</span>
        </div>

        {/* Steps */}
        <div className="flex w-full max-w-xs flex-col">
          {STEPS.map((step, i) => {
            const done = i < currentStep
            const active = i === currentStep
            const pending = i > currentStep

            return (
              <div
                key={step.label}
                className="flex items-center gap-3.5 border-b border-border py-3.5 last:border-b-0"
              >
                <div
                  className={cn(
                    'flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                    done && 'border-primary bg-primary',
                    active && 'border-primary/60 bg-primary/10',
                    pending && 'border-border',
                  )}
                >
                  {done && (
                    <HugeiconsIcon icon={CheckmarkCircle01Icon} size={12} className="text-primary-foreground" />
                  )}
                  {active && (
                    <HugeiconsIcon
                      icon={Loading01Icon}
                      size={11}
                      className="animate-spin text-primary"
                      style={{ animationDuration: '1s' }}
                    />
                  )}
                  {pending && (
                    <span className="text-[9px] font-medium text-muted-foreground/30">{i + 1}</span>
                  )}
                </div>

                <div className="min-w-0">
                  <p className={cn(
                    'text-[13px] font-medium transition-colors duration-300',
                    (done || active) ? 'text-foreground' : 'text-muted-foreground/35',
                  )}>
                    {step.label}
                  </p>
                  <p className={cn(
                    'text-[11px] transition-colors duration-300',
                    (done || active) ? 'text-muted-foreground/60' : 'text-muted-foreground/20',
                  )}>
                    {step.sublabel}
                  </p>
                </div>

                <div className="ml-auto shrink-0">
                  {done && (
                    <HugeiconsIcon icon={CheckmarkCircle01Icon} size={15} className="text-primary" />
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Progress bar */}
        <div className="mt-8 h-px w-full max-w-xs overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-primary transition-all duration-700 ease-out"
            style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
          />
        </div>
        <p className="mt-2 text-[11px] tabular-nums text-muted-foreground/35">
          {Math.round((currentStep / STEPS.length) * 100)}%
        </p>
      </div>
    </div>
  )
}
