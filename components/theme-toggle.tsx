'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Sun01Icon, Moon02Icon } from '@hugeicons/core-free-icons'
import { cn } from '@/lib/utils'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  const isDark = resolvedTheme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cn(
        'fixed bottom-5 right-5 z-50 flex h-9 w-9 items-center justify-center rounded-full border shadow-lg transition-all duration-200',
        'hover:scale-105 active:scale-95',
        isDark
          ? 'border-white/10 bg-white/10 text-white/70 backdrop-blur-md hover:bg-white/15 hover:text-white'
          : 'border-black/10 bg-black/5 text-black/50 backdrop-blur-md hover:bg-black/10 hover:text-black',
      )}
      aria-label="Toggle theme"
    >
      {isDark
        ? <HugeiconsIcon icon={Sun01Icon} size={15} />
        : <HugeiconsIcon icon={Moon02Icon} size={15} />
      }
    </button>
  )
}
