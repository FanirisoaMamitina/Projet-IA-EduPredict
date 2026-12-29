'use client'

import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { GraduationCap } from 'lucide-react'
import { useAuth } from '@/lib/auth/auth-context'

export function AuthGuard({ children }: { children: ReactNode }) {
  const { status } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (status === 'unauthenticated') {
      const target = pathname && pathname !== '/dashboard' ? `?next=${encodeURIComponent(pathname)}` : ''
      router.replace(`/login${target}`)
    }
  }, [status, router, pathname])

  if (status !== 'authenticated') {
    return (
      <div className="grid min-h-svh place-items-center bg-background" role="status" aria-live="polite">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary-text">
            <GraduationCap className="size-6 animate-pulse" aria-hidden />
          </span>
          <p className="text-sm font-medium">Chargement de votre espace…</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
