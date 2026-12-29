import { ChartColumn, History, LayoutDashboard, Settings, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
}

export const DASHBOARD_NAV: NavItem[] = [
  { label: "Vue d'ensemble", href: '/dashboard', icon: LayoutDashboard },
  { label: 'Nouvelle prédiction', href: '/dashboard/predictions', icon: Sparkles },
  { label: 'Historique', href: '/dashboard/history', icon: History },
  { label: 'Analyses', href: '/dashboard/analytics', icon: ChartColumn },
  { label: 'Paramètres', href: '/dashboard/settings', icon: Settings },
]

export function getNavItem(pathname: string): NavItem {
  const matches = DASHBOARD_NAV.filter(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  )

  if (matches.length === 0) return DASHBOARD_NAV[0]

  return matches.reduce((longest, item) => (item.href.length > longest.href.length ? item : longest))
}

export function isNavItemActive(pathname: string, href: string) {
  if (href === '/dashboard') return pathname === href
  return pathname === href || pathname.startsWith(`${href}/`)
}
