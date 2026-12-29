import { Suspense } from 'react'
import type { Metadata } from 'next'
import { LoginPage } from '@/features/auth/components/login-page'

export const metadata: Metadata = {
  title: 'Connexion',
  description: 'Connectez-vous à votre espace EduPredict.',
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <LoginPage />
    </Suspense>
  )
}
