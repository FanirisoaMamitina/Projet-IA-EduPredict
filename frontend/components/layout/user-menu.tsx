'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronDown, LogOut, Settings, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/lib/auth/auth-context'
import { getInitials } from '@/lib/utils'

export function UserMenu() {
  const { user, signOut } = useAuth()
  const router = useRouter()

  if (!user) return null

  const handleSignOut = () => {
    signOut()
    toast.success('Vous êtes déconnecté', { description: 'À bientôt sur EduPredict.' })
    router.replace('/login')
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="flex items-center gap-2 rounded-xl border border-transparent p-1 pr-1.5 outline-none transition-colors duration-200 ease-out hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:pr-2"
        aria-label="Menu utilisateur"
      >
        <span className="grid size-8 place-items-center rounded-lg bg-primary/12 text-xs font-semibold text-primary-text">
          {getInitials(user.name)}
        </span>
        <span className="hidden min-w-0 flex-col items-start leading-tight md:flex">
          <span className="max-w-36 truncate text-[13px] font-semibold text-foreground">{user.name}</span>
          <span className="max-w-36 truncate text-[11px] text-muted-foreground">{user.role}</span>
        </span>
        <ChevronDown className="hidden size-3.5 text-muted-foreground md:block" aria-hidden />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={10} className="w-64 p-1.5">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-2 py-1.5">
            <span className="block truncate text-sm font-semibold text-foreground">{user.name}</span>
            <span className="block truncate text-xs font-normal text-muted-foreground">{user.email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/dashboard/settings" />} className="gap-2 px-2 py-1.5">
          <Settings className="size-4" aria-hidden />
          Profil et préférences
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/dashboard/predictions" />} className="gap-2 px-2 py-1.5">
          <Sparkles className="size-4" aria-hidden />
          Nouvelle prédiction
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={handleSignOut} className="gap-2 px-2 py-1.5">
          <LogOut className="size-4" aria-hidden />
          Se déconnecter
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
