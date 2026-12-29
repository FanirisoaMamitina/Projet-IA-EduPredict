export interface AuthUser {
  id: string
  name: string
  email: string
  role: string
  institution: string
}

export interface AuthSession {
  token: string
  user: AuthUser
}
