import type { AuthSession } from '@/lib/auth/auth.types'
import type { DemoAccount, LoginCredentials } from '@/features/auth/types/auth.types'
import { ApiError, mockDelay } from '@/lib/api/client'

export const DEMO_ACCOUNT: DemoAccount = {
  email: 'demo@edupredict.app',
  password: 'edupredict',
  name: 'Amina Belkacem',
  role: 'Enseignante-chercheuse',
  institution: 'Institut Supérieur de l’Éducation',
}

export async function loginMock(credentials: LoginCredentials): Promise<AuthSession> {
  await mockDelay(520, 900)

  const emailMatches = credentials.email.trim().toLowerCase() === DEMO_ACCOUNT.email
  const passwordMatches = credentials.password === DEMO_ACCOUNT.password

  if (!emailMatches || !passwordMatches) {
    throw new ApiError(
      'Identifiants invalides. Utilisez le compte de démonstration pour accéder à la plateforme.',
      401,
    )
  }

  return {
    token: 'demo-session-token',
    user: {
      id: 'usr-demo-01',
      name: DEMO_ACCOUNT.name,
      email: DEMO_ACCOUNT.email,
      role: DEMO_ACCOUNT.role,
      institution: DEMO_ACCOUNT.institution,
    },
  }
}
