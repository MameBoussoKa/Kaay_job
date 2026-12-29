import { CalendarCheck, House, Search, UserRound } from 'lucide-react'
import { paths } from '@/app/paths'
import { Footer } from '@/components/navigation/Footer'
import type { NavItem } from '@/components/navigation/types'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { homeOf } from '@/features/auth/lib/redirect'
import type { User } from '@/features/auth/types'
import { AppShell } from './AppShell'

function accountItem(user: User | null): NavItem {
  if (!user) return { to: paths.login, label: 'Connexion', icon: UserRound }
  if (user.role === 'client') {
    return { to: paths.account, label: 'Compte', icon: UserRound }
  }
  return { to: homeOf(user.role), label: 'Mon espace', icon: UserRound }
}

export function ClientLayout() {
  const { user } = useAuth()
  const items: NavItem[] = [
    { to: paths.home, label: 'Accueil', icon: House },
    { to: paths.search, label: 'Artisans', icon: Search },
    { to: paths.bookings, label: 'Réservations', icon: CalendarCheck },
    accountItem(user),
  ]

  return <AppShell items={items} footer={<Footer />} />
}
