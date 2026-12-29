'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { AuthSession, AuthUser } from '@/lib/auth/auth.types'
import { clearSession, readSession, writeSession } from '@/lib/auth/session-storage'

type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated'

interface AuthContextValue {
  user: AuthUser | null
  status: AuthStatus
  signIn: (session: AuthSession) => void
  signOut: () => void
  updateProfile: (changes: Partial<Pick<AuthUser, 'name' | 'email' | 'institution' | 'role'>>) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null)
  const [status, setStatus] = useState<AuthStatus>('loading')

  useEffect(() => {
    const stored = readSession()
    setSession(stored)
    setStatus(stored ? 'authenticated' : 'unauthenticated')
  }, [])

  const signIn = useCallback((next: AuthSession) => {
    writeSession(next)
    setSession(next)
    setStatus('authenticated')
  }, [])

  const signOut = useCallback(() => {
    clearSession()
    setSession(null)
    setStatus('unauthenticated')
  }, [])

  const updateProfile = useCallback(
    (changes: Partial<Pick<AuthUser, 'name' | 'email' | 'institution' | 'role'>>) => {
      setSession((current) => {
        if (!current) return current
        const next: AuthSession = { ...current, user: { ...current.user, ...changes } }
        writeSession(next)
        return next
      })
    },
    [],
  )

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      status,
      signIn,
      signOut,
      updateProfile,
    }),
    [session, status, signIn, signOut, updateProfile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth doit être utilisé dans un AuthProvider')
  return context
}
