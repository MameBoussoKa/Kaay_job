import { CalendarCheck, House, Search, UserRound } from 'lucide-react'
import { paths } from '@/app/paths'
import { Footer } from '@/components/navigation/Footer'
import type { NavItem } from '@/components/navigation/types'
import { AppShell } from './AppShell'

const items: NavItem[] = [
  { to: paths.home, label: 'Accueil', icon: House },
  { to: paths.search, label: 'Artisans', icon: Search },
  { to: paths.bookings, label: 'Réservations', icon: CalendarCheck },
  { to: paths.login, label: 'Connexion', icon: UserRound },
]

export function ClientLayout() {
  return <AppShell items={items} footer={<Footer />} />
}
