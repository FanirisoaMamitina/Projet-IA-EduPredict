'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Logo } from '@/components/shared/logo'
import { LoginForm } from '@/features/auth/components/login-form'
import { LoginShowcase } from '@/features/auth/components/login-showcase'
import { useAuth } from '@/lib/auth/auth-context'

export function LoginPage() {
  const { status } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (status === 'authenticated') router.replace('/dashboard')
  }, [status, router])

  return (
    <main className="grid min-h-svh bg-background lg:grid-cols-[1.08fr_1fr]">
      <LoginShowcase />

      <section className="flex flex-col justify-center px-5 py-10 sm:px-10 lg:px-14 xl:px-20">
        <div className="mx-auto w-full max-w-[420px]">
          <div className="mb-8 lg:hidden">
            <Logo href="/login" />
          </div>

          <div className="animate-rise space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary-text">
              Espace enseignant
            </p>
            <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.03em] text-foreground text-balance sm:text-[32px]">
              Bon retour parmi nous
            </h1>
            <p className="pb-6 text-[15px] leading-relaxed text-muted-foreground text-pretty">
              Connectez-vous pour lancer une prédiction, consulter l’historique et suivre les
              tendances de vos cohortes.
            </p>
          </div>

          <div className="animate-rise" style={{ animationDelay: '90ms' }}>
            <LoginForm />
          </div>

          <p className="mt-8 text-center text-xs leading-relaxed text-muted-foreground">
            En vous connectant, vous acceptez l’usage des données de démonstration fournies avec
            cette maquette académique.
          </p>
        </div>
      </section>
    </main>
  )
}
