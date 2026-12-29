import { type ReactNode, useState } from 'react'
import { clearSession, getSessionUser, loginUser, registerUser } from '@/services/auth'
import { type Auth, AuthContext } from '../hooks/useAuth'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState(getSessionUser)

  const auth: Auth = {
    user,
    login: async (credentials) => setUser(await loginUser(credentials)),
    register: async (registration) => setUser(await registerUser(registration)),
    logout: () => {
      clearSession()
      setUser(null)
    },
  }

  return <AuthContext value={auth}>{children}</AuthContext>
}
