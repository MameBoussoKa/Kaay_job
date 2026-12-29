import { NavLink } from 'react-router'
import type { NavItem } from './types'

/** Menu du téléphone, en bas de l'écran, à portée du pouce. */
export function BottomNav({ items }: { items: NavItem[] }) {
  return (
    <nav
      aria-label="Menu du téléphone"
      className="fixed inset-x-0 bottom-0 z-10 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            `flex min-h-16 flex-1 flex-col items-center justify-center gap-1 text-[13px] ${
              isActive ? 'font-semibold text-brand' : 'text-muted'
            }`
          }
        >
          <Icon className="size-6" aria-hidden />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
