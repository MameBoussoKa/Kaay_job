import { NavLink } from 'react-router'
import { Logo } from './Logo'
import type { NavItem } from './types'

type HeaderProps = {
  items: NavItem[]
  /** Nom de l'espace affiché à côté du logo, par exemple « Artisan ». */
  space?: string
}

export function Header({ items, space }: HeaderProps) {
  return (
    <header className="border-b border-line bg-white">
      <div className="container-page flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          {space && (
            <span className="rounded-md bg-sun px-2 py-1 text-sm font-medium">
              {space}
            </span>
          )}
        </div>
        <nav aria-label="Menu principal" className="hidden gap-1 md:flex">
          {items.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `flex min-h-11 items-center rounded-lg px-4 transition-colors ${
                  isActive ? 'bg-sun-soft font-medium' : 'text-muted hover:text-ink'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
