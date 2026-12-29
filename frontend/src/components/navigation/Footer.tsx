import { Link } from 'react-router'
import { paths } from '@/app/paths'
import { Logo } from './Logo'

const groups = [
  {
    title: 'Clients',
    links: [
      { to: paths.search, label: 'Trouver un artisan' },
      { to: paths.bookings, label: 'Mes réservations' },
    ],
  },
  {
    title: 'Artisans',
    links: [
      { to: paths.register, label: 'Créer mon profil' },
      { to: paths.artisan.requests, label: 'Voir mes demandes' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-sun-soft">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-[2fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-2 max-w-xs text-muted">
            Les artisans près de chez vous, partout au Sénégal.
          </p>
        </div>
        {groups.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="text-base">{title}</h2>
            <ul className="mt-1">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="flex min-h-11 items-center text-muted hover:text-ink hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="container-page pb-6 text-sm text-muted">
        © {new Date().getFullYear()} KaayJob
      </p>
    </footer>
  )
}
