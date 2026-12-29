import { createContext, use } from 'react'
import type { Credentials, Registration, User } from '../types'

export type Auth = {
  user: User | null
  login: (credentials: Credentials) => Promise<void>
  register: (registration: Registration) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<Auth | null>(null)

export function useAuth() {
  const auth = use(AuthContext)
  if (!auth) throw new Error('useAuth doit être utilisé dans AuthProvider')
  return auth
}
