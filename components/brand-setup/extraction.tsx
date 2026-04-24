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

const STEPS: { label: string; sublabel: string; icon: IconSvgElement }[] = [
  { label: 'Scanning website', sublabel: 'Reading pages and structure', icon: ScanIcon },
  { label: 'Extracting colors', sublabel: 'Identifying palette and contrast', icon: ColorsIcon },
  { label: 'Analyzing typography', sublabel: 'Detecting fonts and hierarchy', icon: Edit01Icon },
  { label: 'Reading brand voice', sublabel: 'Understanding tone and style', icon: MagicWand01Icon },
  { label: 'Finalizing', sublabel: 'Building your brand profile', icon: CheckmarkCircle01Icon },
]

const STEP_DURATION = 1400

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
    <div className="flex h-full flex-col items-center justify-center">
      {/* Label */}
      <p className="mb-7 text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground/60">
        Extracting Brand
      </p>

      {/* Domain badge */}
      <div className="mb-12 flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2 text-[13px] text-foreground">
        <span
          className="h-[7px] w-[7px] animate-pulse rounded-full bg-green-500"
          style={{ animationDuration: '1.4s' }}
        />
        <span className="font-mono">{domain || 'yourcompany.com'}</span>
      </div>

      {/* Steps */}
      <div className="flex w-full max-w-[340px] flex-col">
        {STEPS.map((step, i) => {
          const done = i < currentStep
          const active = i === currentStep
          const pending = i > currentStep

          return (
            <div
              key={step.label}
              className={cn(
                'flex items-center gap-3.5 border-b border-border py-3.5 transition-all duration-300',
                'last:border-b-0',
              )}
            >
              {/* Step icon / state */}
              <div
                className={cn(
                  'flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                  done && 'border-primary bg-primary',
                  active && 'border-primary/60 bg-primary/10',
                  pending && 'border-border bg-transparent',
                )}
              >
                {done && (
                  <HugeiconsIcon
                    icon={CheckmarkCircle01Icon}
                    size={12}
                    className="text-primary-foreground"
                  />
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
                  <span className="text-[9px] font-medium text-muted-foreground/40">
                    {i + 1}
                  </span>
                )}
              </div>

              {/* Text */}
              <div className="min-w-0">
                <p
                  className={cn(
                    'text-[13px] font-medium transition-colors duration-300',
                    done && 'text-foreground',
                    active && 'text-foreground',
                    pending && 'text-muted-foreground/40',
                  )}
                >
                  {step.label}
                </p>
                <p
                  className={cn(
                    'text-[11px] transition-colors duration-300',
                    done && 'text-muted-foreground/60',
                    active && 'text-muted-foreground/60',
                    pending && 'text-muted-foreground/25',
                  )}
                >
                  {step.sublabel}
                </p>
              </div>

              {/* Right icon — done check */}
              <div className="ml-auto shrink-0">
                {done && (
                  <HugeiconsIcon
                    icon={CheckmarkCircle01Icon}
                    size={16}
                    className="text-primary"
                  />
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Progress bar */}
      <div className="mt-8 h-[3px] w-[340px] overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full bg-primary transition-all duration-700 ease-out"
          style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
        />
      </div>
      <p className="mt-2.5 text-[11px] tabular-nums text-muted-foreground/40">
        {Math.round((currentStep / STEPS.length) * 100)}%
      </p>
    </div>
  )
}
