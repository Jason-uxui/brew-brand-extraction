'use client'

import { useState } from 'react'
import { DomainEntry } from '@/components/brand-setup/domain-entry'
import { Extraction } from '@/components/brand-setup/extraction'
import { BrandResult } from '@/components/brand-setup/brand-result'
import { ManualSetup } from '@/components/brand-setup/manual-setup'

type Screen = 'entry' | 'extracting' | 'result' | 'manual'

export default function Page() {
  const [screen, setScreen] = useState<Screen>('entry')
  const [domain, setDomain] = useState('')

  return (
    <div className="h-svh overflow-hidden bg-background">
      {screen === 'entry' && (
        <DomainEntry
          onExtract={(d) => {
            setDomain(d)
            setScreen('extracting')
          }}
          onManual={(d) => {
            setDomain(d)
            setScreen('manual')
          }}
        />
      )}

      {screen === 'extracting' && (
        <Extraction domain={domain} onComplete={() => setScreen('result')} />
      )}

      {screen === 'result' && (
        <BrandResult
          domain={domain}
          onClose={() => setScreen('entry')}
          onEditManually={() => setScreen('manual')}
          onStartCreating={() => {}}
        />
      )}

      {screen === 'manual' && (
        <ManualSetup domain={domain} onFinish={() => {}} />
      )}
    </div>
  )
}
