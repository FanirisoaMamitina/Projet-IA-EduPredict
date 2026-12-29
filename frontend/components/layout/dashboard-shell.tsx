'use client'

import { useState } from 'react'
import type { ReactNode } from 'react'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { AuthGuard } from '@/components/layout/auth-guard'
import { Sidebar, SidebarContent } from '@/components/layout/sidebar'
import { Topbar } from '@/components/layout/topbar'
import { useSidebarState } from '@/hooks/use-sidebar-state'
import { cn } from '@/lib/utils'

export function DashboardShell({ children }: { children: ReactNode }) {
  const { collapsed, toggle } = useSidebarState()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <AuthGuard>
      <div className="min-h-svh bg-background">
        <Sidebar collapsed={collapsed} />

        <div
          className={cn(
            'flex min-h-svh flex-col transition-[padding] duration-200 ease-out',
            collapsed ? 'lg:pl-[76px]' : 'lg:pl-[264px]',
          )}
        >
          <Topbar
            collapsed={collapsed}
            onToggleCollapse={toggle}
            onOpenMobileNav={() => setMobileOpen(true)}
          />
          <main className="w-full min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8 2xl:px-10">
            {children}
          </main>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent
            side="left"
            className="w-[276px] gap-0 border-sidebar-border bg-sidebar p-0 text-sidebar-foreground sm:max-w-[280px]"
          >
            <SheetTitle className="sr-only">Navigation EduPredict</SheetTitle>
            <SheetDescription className="sr-only">
              Accédez aux différentes sections de la plateforme.
            </SheetDescription>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>
    </AuthGuard>
  )
}
