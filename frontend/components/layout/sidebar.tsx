'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'
import { toast } from 'sonner'
import { Logo } from '@/components/shared/logo'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { isNavItemActive, DASHBOARD_NAV } from '@/components/layout/nav-config'
import { useAuth } from '@/lib/auth/auth-context'
import { cn, getInitials } from '@/lib/utils'

interface SidebarContentProps {
  collapsed?: boolean
  onNavigate?: () => void
}

export function SidebarContent({ collapsed = false, onNavigate }: SidebarContentProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, signOut } = useAuth()

  const handleSignOut = () => {
    signOut()
    toast.success('Vous êtes déconnecté', { description: 'À bientôt sur EduPredict.' })
    router.replace('/login')
  }

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div
        className={cn(
          'flex h-16 shrink-0 items-center border-b border-sidebar-border',
          collapsed ? 'justify-center px-0' : 'px-5',
        )}
      >
        <Logo
          withText={!collapsed}
          href="/dashboard"
          className="text-sidebar-foreground"
          textClassName="text-sidebar-foreground"
        />
      </div>

      <nav
        aria-label="Navigation principale"
        className="scrollbar-slim flex-1 overflow-y-auto px-3 py-5"
      >
        {!collapsed && (
          <p className="mb-2.5 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Espace de travail
          </p>
        )}

        <ul className="flex flex-col gap-1">
          {DASHBOARD_NAV.map((item) => {
            const Icon = item.icon
            const active = isNavItemActive(pathname, item.href)

            const link = (
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group/nav relative flex h-10 items-center gap-3 rounded-xl px-3 text-[13.5px] font-medium outline-none transition-colors duration-200 ease-out focus-visible:ring-3 focus-visible:ring-sidebar-ring/50',
                  collapsed && 'justify-center px-0',
                  active
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground ring-1 ring-sidebar-border before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[3px] before:rounded-full before:bg-sidebar-primary'
                    : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground',
                )}
              >
                <Icon
                  className={cn(
                    'size-[18px] shrink-0 transition-colors duration-200 ease-out',
                    active
                      ? 'text-sidebar-primary'
                      : 'text-muted-foreground group-hover/nav:text-foreground',
                  )}
                  aria-hidden
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            )

            return (
              <li key={item.href}>
                {collapsed ? (
                  <Tooltip>
                    <TooltipTrigger render={link} />
                    <TooltipContent side="right" sideOffset={12}>
                      {item.label}
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  link
                )}
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-sidebar-border p-3">
        <div className={cn('flex items-center gap-3', collapsed ? 'flex-col' : 'justify-between')}>
          <div className={cn('flex min-w-0 items-center gap-2.5', collapsed && 'flex-col gap-1.5')}>
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sidebar-primary/22 text-xs font-semibold text-sidebar-accent-foreground ring-1 ring-sidebar-border dark:text-sidebar-primary-foreground">
              {user ? getInitials(user.name) : 'EP'}
            </span>
            {!collapsed && (
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="truncate text-[13px] font-semibold text-sidebar-foreground">
                  {user?.name ?? 'Invité'}
                </span>
                <span className="truncate text-[11px] text-muted-foreground">
                  {user?.role ?? 'Enseignant'}
                </span>
              </span>
            )}
          </div>

          <Tooltip>
            <TooltipTrigger
              render={
                <button
                  type="button"
                  onClick={handleSignOut}
                  aria-label="Se déconnecter"
                  className="grid size-9 shrink-0 place-items-center rounded-xl text-muted-foreground outline-none transition-colors duration-200 ease-out hover:bg-sidebar-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-sidebar-ring/50"
                />
              }
            >
              <LogOut className="size-4" aria-hidden />
            </TooltipTrigger>
            <TooltipContent side={collapsed ? 'right' : 'top'}>Se déconnecter</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  )
}

interface SidebarProps {
  collapsed: boolean
}

export function Sidebar({ collapsed }: SidebarProps) {
  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-40 hidden w-[264px] border-r border-sidebar-border bg-sidebar transition-[width] duration-200 ease-out lg:block',
        collapsed && 'w-[76px]',
      )}
    >
      <SidebarContent collapsed={collapsed} />
    </aside>
  )
}
