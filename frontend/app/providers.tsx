'use client'

import type { ReactNode } from 'react'
import { SWRConfig } from 'swr'
import { AuthProvider } from '@/lib/auth/auth-context'
import { ThemeProvider } from '@/lib/theme/theme-provider'
import { PreferenceSync } from '@/lib/theme/preference-sync'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <PreferenceSync />
      <AuthProvider>
        <SWRConfig
          value={{
            revalidateOnFocus: false,
            keepPreviousData: true,
            shouldRetryOnError: false,
          }}
        >
          <TooltipProvider>{children}</TooltipProvider>
        </SWRConfig>
        <Toaster position="top-right" richColors closeButton />
      </AuthProvider>
    </ThemeProvider>
  )
}
