import type { ReactNode } from 'react'
import { Navigate, useSearchParams } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { homeOf, safeNextPath } from '../lib/redirect'

/** Cadre commun à la connexion et à l'inscription. Redirige dès que l'on est connecté. */
export function AuthPage({ title, children }: { title: string; children: ReactNode }) {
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
    <section className="container-page py-8 sm:py-14">
      <div className="mx-auto max-w-md">
        <h1 className="mb-6 text-3xl sm:text-4xl">{title}</h1>
        {children}
      </div>
    </section>
  )
}
