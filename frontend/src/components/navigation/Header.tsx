import type { ReactNode } from 'react'
import { NavLink } from 'react-router'
import { Logo } from './Logo'
import type { NavItem } from './types'

type HeaderProps = {
  items: NavItem[]
  /** Nom de l'espace affiché à côté du logo, par exemple « Artisan ». */
  space?: string
  action?: ReactNode
}

function linkColors(isActive: boolean, onDark: boolean) {
  if (onDark)
    return isActive ? 'bg-white/15 font-medium' : 'text-white/80 hover:text-white'
  return isActive ? 'bg-sun-soft font-medium' : 'text-muted hover:text-ink'
}

/** En-tête blanc pour les clients, vert pour les espaces artisan et admin. */
export function Header({ items, space, action }: HeaderProps) {
  return (
    <header
      className={
        space
          ? 'bg-brand text-white [&_:focus-visible]:outline-sun'
          : 'border-b border-line bg-white'
      }
    >
      <div className="container-page flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo onDark={Boolean(space)} />
          {space && (
            <span className="rounded-md bg-sun text-ink px-2 py-1 text-sm font-medium">
              {space}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <nav aria-label="Menu principal" className="hidden gap-1 md:flex">
            {items.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end
                className={({ isActive }) =>
                  `flex min-h-11 items-center rounded-lg px-4 transition-colors ${linkColors(
                    isActive,
                    Boolean(space),
                  )}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          {action}
        </div>
      </div>
    </header>
  )
}
