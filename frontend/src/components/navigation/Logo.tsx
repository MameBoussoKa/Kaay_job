import { Link } from 'react-router'
import { paths } from '@/app/paths'

type LogoProps = {
  /** Version jaune, pour les fonds noirs. */
  onDark?: boolean
}

/** Un repère de carte avec le K de KaayJob. Garder le même dessin dans public/favicon.svg. */
export function Logo({ onDark = false }: LogoProps) {
  return (
    <Link
      to={paths.home}
      className="flex min-h-11 items-center gap-2 text-2xl font-bold tracking-tight"
    >
      <svg viewBox="0 0 32 40" className="h-10 w-8" aria-hidden>
        <path
          d="M16 39C7 28 1 23 1 15.5a15 15 0 0 1 30 0C31 23 25 28 16 39z"
          className={onDark ? 'fill-sun' : 'fill-brand'}
        />
        <path
          d="M11.5 8v15M20.5 8l-9 7.5 9 7.5"
          className={`fill-none ${onDark ? 'stroke-ink' : 'stroke-sun'}`}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>
        Kaay<span className="font-normal">Job</span>
      </span>
    </Link>
  )
}
