import type { ReactNode } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import { BottomNav } from '@/components/navigation/BottomNav'
import { Header } from '@/components/navigation/Header'
import type { NavItem } from '@/components/navigation/types'

type AppShellProps = {
  items: NavItem[]
  space?: string
  /** Bouton affiché à droite de l'en-tête. */
  action?: ReactNode
  footer?: ReactNode
}

/** Structure commune aux trois espaces : en-tête, contenu, menu du téléphone. */
export function AppShell({ items, space, action, footer }: AppShellProps) {
  return (
    <div className="flex min-h-dvh flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      <Header items={items} space={space} action={action} />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      {footer}
      <BottomNav items={items} />
      <ScrollRestoration />
    </div>
  )
}
