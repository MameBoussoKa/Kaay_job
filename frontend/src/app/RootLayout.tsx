import { Outlet } from 'react-router'
import { AuthProvider } from '@/features/auth/components/AuthProvider'

export function RootLayout() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  )
}
