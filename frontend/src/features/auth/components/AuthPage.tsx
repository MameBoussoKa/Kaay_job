import type { ReactNode } from 'react'
import { Navigate, useSearchParams } from 'react-router'
import { StreetIllustration } from '@/components/illustrations/StreetIllustration'
import { useAuth } from '../hooks/useAuth'
import { homeOf, safeNextPath } from '../lib/redirect'

type AuthPageProps = { title: string; subtitle: string; children: ReactNode }

/** Cadre commun à la connexion et à l'inscription. Redirige dès que l'on est connecté. */
export function AuthPage({ title, subtitle, children }: AuthPageProps) {
  const { user } = useAuth()
  const [searchParams] = useSearchParams()

  if (user) {
    return (
      <Navigate
        to={safeNextPath(searchParams.get('suite')) ?? homeOf(user.role)}
        replace
      />
    )
  }

  return (
    <div className="grid flex-1 lg:grid-cols-2">
      <div className="flex flex-col justify-between overflow-hidden bg-sun">
        <div className="px-4 py-8 sm:px-6 lg:px-12 lg:py-16">
          <h1 className="text-3xl sm:text-5xl">{title}</h1>
          <p className="mt-2 max-w-md text-lg">{subtitle}</p>
        </div>
        <div className="max-lg:hidden">
          <StreetIllustration />
        </div>
      </div>
      <div className="px-4 py-8 sm:px-6 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-md">{children}</div>
      </div>
    </div>
  )
}
