import type { AuthSession } from '@/lib/auth/auth.types'

const SESSION_KEY = 'edupredict:session:v1'

export function readSession(): AuthSession | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<AuthSession>
    if (!parsed.token || !parsed.user?.email) return null
    return parsed as AuthSession
  } catch {
    return null
  }
}

export function writeSession(session: AuthSession) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearSession() {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(SESSION_KEY)
}

export function getAccessToken() {
  return readSession()?.token ?? null
}

export function clearAccessToken() {
  clearSession()
}
