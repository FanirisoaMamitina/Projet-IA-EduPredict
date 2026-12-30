'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Building2, Loader2, Mail, Save, UserRound } from 'lucide-react'
import { toast } from 'sonner'
import { z } from 'zod'
import { SectionCard } from '@/components/shared/section-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { ProfileFormValues } from '@/features/settings/types/settings.types'
import { useAuth } from '@/lib/auth/auth-context'
import { getInitials } from '@/lib/utils'

const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Le nom doit contenir au moins 3 caractères.')
    .max(60, 'Le nom ne peut pas dépasser 60 caractères.'),
  email: z
    .string()
    .trim()
    .min(1, 'L’adresse e-mail est requise.')
    .pipe(z.email('Adresse e-mail invalide.')),
  institution: z
    .string()
    .trim()
    .min(2, 'Indiquez le nom de votre établissement.')
    .max(80, '80 caractères maximum.'),
  role: z
    .string()
    .trim()
    .min(2, 'Indiquez votre fonction.')
    .max(50, '50 caractères maximum.'),
})

export function ProfileForm() {
  const { user, updateProfile } = useAuth()

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name ?? '',
      email: user?.email ?? '',
      institution: user?.institution ?? '',
      role: user?.role ?? '',
    },
  })

  const watchedName = watch('name')
  const watchedRole = watch('role')

  const onSubmit = handleSubmit(async (values) => {
    updateProfile(values)
    reset(values)
    toast.success('Profil mis à jour', {
      description: 'Vos informations sont enregistrées sur cet appareil.',
    })
  })

  return (
    <SectionCard
      title="Informations du profil"
      description="Ces informations sont affichées dans la barre latérale et le menu utilisateur."
      bodyClassName="p-0"
    >
      <div className="flex items-center gap-4 border-b border-border px-5 pb-5 sm:px-6">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary/12 text-base font-semibold text-primary-text">
          {getInitials(watchedName || user?.name || 'EP')}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold text-foreground">
            {watchedName || user?.name}
          </p>
          <p className="truncate text-[13px] text-muted-foreground">
            {watchedRole || user?.role} · {user?.institution}
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-5 px-5 py-5 sm:px-6 sm:py-6">
        <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="profile-name" className="text-[13px] font-medium text-foreground">
              Nom complet
            </Label>
            <div className="relative">
              <UserRound
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <Input
                id="profile-name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'profile-name-error' : undefined}
                className="h-10 rounded-xl border-input bg-card pl-9 pr-3 dark:bg-background/70 text-sm shadow-none focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/15"
                {...register('name')}
              />
            </div>
            {errors.name && (
              <p id="profile-name-error" className="text-xs font-medium text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-role" className="text-[13px] font-medium text-foreground">
              Fonction
            </Label>
            <Input
              id="profile-role"
              aria-invalid={Boolean(errors.role)}
              aria-describedby={errors.role ? 'profile-role-error' : undefined}
              className="h-10 rounded-xl border-input bg-card px-3 text-sm shadow-none dark:bg-background/70 focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/15"
              {...register('role')}
            />
            {errors.role && (
              <p id="profile-role-error" className="text-xs font-medium text-destructive">
                {errors.role.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-email" className="text-[13px] font-medium text-foreground">
              Adresse e-mail
            </Label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <Input
                id="profile-email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'profile-email-error' : undefined}
                className="h-10 rounded-xl border-input bg-card pl-9 pr-3 dark:bg-background/70 text-sm shadow-none focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/15"
                {...register('email')}
              />
            </div>
            {errors.email && (
              <p id="profile-email-error" className="text-xs font-medium text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-institution" className="text-[13px] font-medium text-foreground">
              Établissement
            </Label>
            <div className="relative">
              <Building2
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <Input
                id="profile-institution"
                aria-invalid={Boolean(errors.institution)}
                aria-describedby={errors.institution ? 'profile-institution-error' : undefined}
                className="h-10 rounded-xl border-input bg-card pl-9 pr-3 dark:bg-background/70 text-sm shadow-none focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/15"
                {...register('institution')}
              />
            </div>
            {errors.institution && (
              <p id="profile-institution-error" className="text-xs font-medium text-destructive">
                {errors.institution.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-5">
          {isDirty && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => reset()}
              className="h-10 rounded-xl px-4 text-[13px]"
            >
              Annuler
            </Button>
          )}
          <Button
            type="submit"
            disabled={!isDirty || isSubmitting}
            className="h-10 rounded-xl px-4 text-[13px] font-semibold"
          >
            {isSubmitting ? (
              <Loader2 className="size-4 animate-spin" aria-hidden />
            ) : (
              <Save className="size-4" aria-hidden />
            )}
            Enregistrer les modifications
          </Button>
        </div>
      </form>
    </SectionCard>
  )
}
