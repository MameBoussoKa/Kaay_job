import { Phone, UserRound } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { useAuth } from '../hooks/useAuth'
import { LogoutButton } from '../components/LogoutButton'
import { formatPhone } from '../lib/phone'

export function AccountPage() {
  const { user } = useAuth()
  if (!user) return null

  const details = [
    { label: 'Nom', value: user.name, icon: UserRound },
    { label: 'Téléphone', value: formatPhone(user.phone), icon: Phone },
  ]

  return (
    <>
      <PageHeader title="Mon compte" />
      <section className="container-page py-8 sm:py-12">
        <dl className="mb-8 grid gap-3 sm:grid-cols-2">
          {details.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-4 rounded-xl bg-sun-soft p-5"
            >
              <Icon className="size-7 shrink-0 text-brand" aria-hidden />
              <div>
                <dt className="text-muted">{label}</dt>
                <dd className="text-lg font-medium">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
        <LogoutButton />
      </section>
    </>
  )
}
