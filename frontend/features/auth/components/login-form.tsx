'use client'

import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { ArrowRight, Eye, EyeOff, Loader2, LockKeyhole, Mail, TriangleAlert } from 'lucide-react'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useLogin } from '@/features/auth/hooks/use-login'
import { DEMO_ACCOUNT } from '@/features/auth/services/auth.mock'
import type { LoginCredentials } from '@/features/auth/types/auth.types'

const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'L’adresse e-mail est requise.')
    .pipe(z.email('Adresse e-mail invalide.')),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères.'),
})

export function LoginForm() {
  const { login, isSubmitting, errorMessage, clearError } = useLogin()
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginCredentials>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onSubmit',
  })

  const onSubmit = handleSubmit(async (values) => {
    await login(values)
  })

  const fillDemoAccount = () => {
    clearError()
    reset({ email: DEMO_ACCOUNT.email, password: DEMO_ACCOUNT.password })
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-destructive/25 bg-destructive/8 px-3.5 py-3 text-[13px] leading-relaxed text-destructive"
        >
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p>{errorMessage}</p>
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="login-email" className="text-[13px] font-medium text-foreground">
          Adresse e-mail
        </Label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            id="login-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="prenom@etablissement.fr"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'login-email-error' : undefined}
            className="h-11 rounded-xl border-input bg-card pl-10 pr-3.5 dark:bg-background/70 text-[15px] shadow-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/15"
            {...register('email')}
          />
        </div>
        {errors.email && (
          <p id="login-email-error" className="text-xs font-medium text-destructive">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-3">
          <Label htmlFor="login-password" className="text-[13px] font-medium text-foreground">
            Mot de passe
          </Label>
        </div>
        <div className="relative">
          <LockKeyhole
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Votre mot de passe"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'login-password-error' : undefined}
            className="h-11 rounded-xl border-input bg-card pl-10 pr-11 dark:bg-background/70 text-[15px] shadow-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/15"
            {...register('password')}
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
            className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground outline-none transition-colors duration-200 ease-out hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {showPassword ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
          </button>
        </div>
        {errors.password && (
          <p id="login-password-error" className="text-xs font-medium text-destructive">
            {errors.password.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="h-11 w-full rounded-xl text-sm font-semibold shadow-[0_14px_30px_-14px_var(--primary)] transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Connexion en cours…
          </>
        ) : (
          <>
            Se connecter
            <ArrowRight className="size-4" aria-hidden />
          </>
        )}
      </Button>

      <div className="rounded-2xl border border-border bg-muted/50 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[13px] font-semibold text-foreground">Compte de démonstration</p>
            <p className="font-mono text-xs text-muted-foreground">{DEMO_ACCOUNT.email}</p>
            <p className="font-mono text-xs text-muted-foreground">{DEMO_ACCOUNT.password}</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={fillDemoAccount} className="shrink-0 rounded-lg">
            Pré-remplir
          </Button>
        </div>
      </div>
    </form>
  )
}
