import { Inbox, UserRound } from 'lucide-react'
import { paths } from '@/app/paths'
import type { NavItem } from '@/components/navigation/types'
import { LogoutButton } from '@/features/auth/components/LogoutButton'
import { AppShell } from './AppShell'

const items: NavItem[] = [
  { to: paths.artisan.requests, label: 'Demandes', icon: Inbox },
  { to: paths.artisan.profile, label: 'Mon profil', icon: UserRound },
]

export function ArtisanLayout() {
  return <AppShell items={items} space="Artisan" action={<LogoutButton compact />} />
}
