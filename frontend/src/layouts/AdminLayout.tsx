import { BadgeCheck, LayoutDashboard } from 'lucide-react'
import { paths } from '@/app/paths'
import type { NavItem } from '@/components/navigation/types'
import { AppShell } from './AppShell'

const items: NavItem[] = [
  { to: paths.admin.overview, label: "Vue d'ensemble", icon: LayoutDashboard },
  { to: paths.admin.verifications, label: 'Vérifications', icon: BadgeCheck },
]

export function AdminLayout() {
  return <AppShell items={items} space="Admin" />
}
