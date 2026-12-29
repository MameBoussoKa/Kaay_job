import { Lock } from 'lucide-react'
import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { loginPath } from '@/app/paths'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { PageMessage } from '@/components/ui/PageMessage'
import { useAuth } from '../hooks/useAuth'
import { homeOf } from '../lib/redirect'
import type { Role } from '../types'

const labels: Record<Role, string> = {
  client: 'aux clients',
  artisan: 'aux artisans',
  admin: "à l'administrateur",
}

/** Affiche une page seulement au bon rôle. Sans connexion, renvoie vers la connexion. */
export function RequireRole({ only, children }: { only: Role; children: ReactNode }) {
  const { user } = useAuth()
  const { pathname, search } = useLocation()

  if (!user) return <Navigate to={loginPath(pathname + search)} replace />
  if (user.role === only) return children

  return (
    <PageMessage
      icon={Lock}
      title="Vous n'avez pas accès à cette page"
      action={<ButtonLink to={homeOf(user.role)}>Retour à mon espace</ButtonLink>}
    >
      <p>Elle est réservée {labels[only]}.</p>
    </PageMessage>
  )
}
