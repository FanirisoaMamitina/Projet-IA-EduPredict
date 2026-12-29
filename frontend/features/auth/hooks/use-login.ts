'use client'

import { useCallback, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { ApiError } from '@/lib/api/client'
import { useAuth } from '@/lib/auth/auth-context'
import { loginWithCredentials } from '@/features/auth/services/auth.api'
import type { LoginCredentials } from '@/features/auth/types/auth.types'

export function useLogin() {
  const { signIn } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const nextPath = searchParams.get('next')
  const redirectTo = nextPath && nextPath.startsWith('/dashboard') ? nextPath : '/dashboard'

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      setIsSubmitting(true)
      setErrorMessage(null)

      try {
        const session = await loginWithCredentials(credentials)
        signIn(session)
        toast.success(`Bienvenue, ${session.user.name.split(' ')[0]}`, {
          description: 'Votre espace EduPredict est prêt.',
        })
        router.replace(redirectTo)
      } catch (error) {
        const message =
          error instanceof ApiError
            ? error.message
            : 'Une erreur inattendue est survenue. Merci de réessayer.'
        setErrorMessage(message)
      } finally {
        setIsSubmitting(false)
      }
    },
    [redirectTo, router, signIn],
  )

  return { login, isSubmitting, errorMessage, clearError: () => setErrorMessage(null) }
}
