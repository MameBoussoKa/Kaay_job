import type { ReactNode } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import { BottomNav } from '@/components/navigation/BottomNav'
import { Header } from '@/components/navigation/Header'
import type { NavItem } from '@/components/navigation/types'

type AppShellProps = {
  items: NavItem[]
  space?: string
  footer?: ReactNode
}

/** Structure commune aux trois espaces : en-tête, contenu, menu du téléphone. */
export function AppShell({ items, space, footer }: AppShellProps) {
  return (
    <div className="flex min-h-dvh flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      <Header items={items} space={space} />
      <main className="flex-1">
        <Outlet />
      </main>
      {footer}
      <BottomNav items={items} />
      <ScrollRestoration />
    </div>
  )
}
