'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { getNavItem } from '@/components/layout/nav-config'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { UserMenu } from '@/components/layout/user-menu'
import { NotificationsMenu } from '@/features/notifications/components/notifications-menu'

interface TopbarProps {
  collapsed: boolean
  onToggleCollapse: () => void
  onOpenMobileNav: () => void
}

export function Topbar({ collapsed, onToggleCollapse, onOpenMobileNav }: TopbarProps) {
  const pathname = usePathname()
  const current = getNavItem(pathname)

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-2 border-b border-border bg-background/85 px-4 backdrop-blur-xl sm:gap-3 sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="size-9 rounded-xl text-muted-foreground lg:hidden"
        onClick={onOpenMobileNav}
        aria-label="Ouvrir la navigation"
      >
        <Menu className="size-5" aria-hidden />
      </Button>

      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              className="hidden size-9 rounded-xl text-muted-foreground hover:text-foreground lg:inline-flex"
              onClick={onToggleCollapse}
              aria-label={
                collapsed
                  ? 'Déplier la barre latérale (Ctrl+B)'
                  : 'Replier la barre latérale (Ctrl+B)'
              }
              aria-keyshortcuts="Control+B Meta+B"
              aria-expanded={!collapsed}
            />
          }
        >
          {collapsed ? (
            <PanelLeftOpen className="size-4.5" aria-hidden />
          ) : (
            <PanelLeftClose className="size-4.5" aria-hidden />
          )}
        </TooltipTrigger>
        <TooltipContent side="bottom">
          {collapsed
            ? 'Déplier la barre latérale (Ctrl+B)'
            : 'Replier la barre latérale (Ctrl+B)'}
        </TooltipContent>
      </Tooltip>

      <Separator orientation="vertical" className="mx-1 hidden h-7 sm:block" />

      <div className="min-w-0 flex-1">
        <nav aria-label="Fil d'Ariane" className="hidden items-center gap-1.5 text-[11px] text-muted-foreground sm:flex">
          <Link href="/dashboard" className="transition-colors duration-200 ease-out hover:text-foreground">
            EduPredict
          </Link>
          <ChevronRight className="size-3" aria-hidden />
          <span>Espace de travail</span>
          {current.href !== '/dashboard' && (
            <>
              <ChevronRight className="size-3" aria-hidden />
              <span className="text-foreground" aria-current="page">
                {current.label}
              </span>
            </>
          )}
        </nav>
        <p className="truncate text-sm font-semibold tracking-tight text-foreground">
          {current.label}
        </p>
      </div>

      <div className="flex items-center gap-0.5 sm:gap-1.5">
        <NotificationsMenu />
        <ThemeToggle />
        <Separator orientation="vertical" className="mx-1.5 hidden h-6 sm:block" />
        <UserMenu />
      </div>
    </header>
  )
}
