import { useAuth } from '../hooks/useAuth'
import { LogoutButton } from '../components/LogoutButton'
import { formatPhone } from '../lib/phone'

export function AccountPage() {
  const { user } = useAuth()
  if (!user) return null

  return (
    <section className="container-page py-8 sm:py-14">
      <h1 className="text-3xl sm:text-4xl">Mon compte</h1>
      <dl className="mt-6 mb-8 grid gap-4 text-lg">
        <div>
          <dt className="text-base text-muted">Nom</dt>
          <dd className="font-medium">{user.name}</dd>
        </div>
        <div>
          <dt className="text-base text-muted">Téléphone</dt>
          <dd className="font-medium">{formatPhone(user.phone)}</dd>
        </div>
      </dl>
      <LogoutButton />
    </section>
  )
}
