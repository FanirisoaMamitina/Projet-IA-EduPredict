import { API_ENDPOINTS, apiClient, isApiConfigured } from '@/lib/api/client'
import type { AuthSession } from '@/lib/auth/auth.types'
import { loginMock } from '@/features/auth/services/auth.mock'
import type { LoginCredentials } from '@/features/auth/types/auth.types'

export async function loginWithCredentials(credentials: LoginCredentials): Promise<AuthSession> {
  if (!isApiConfigured()) return loginMock(credentials)

  return apiClient.post<AuthSession>(API_ENDPOINTS.auth.login, credentials, { auth: false })
}
