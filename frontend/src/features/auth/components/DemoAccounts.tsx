import { Button } from '@/components/ui/Button'
import { DEMO_PASSWORD, demoUsers } from '@/services/mocks/accounts'
import { useAuth } from '../hooks/useAuth'
import type { Role } from '../types'

const labels: Record<Role, string> = {
  client: 'Client',
  artisan: 'Artisan',
  admin: 'Admin',
}

/** Connexion d'essai en un clic. À supprimer avec services/mocks/accounts.ts. */
export function DemoAccounts() {
  const { login } = useAuth()

  return (
    <section className="mt-10 rounded-xl bg-sun-soft p-5">
      <h2 className="text-lg">Comptes d'essai</h2>
      <p className="mt-1 mb-4 text-muted">Pour tester le site sans créer de compte.</p>
      <div className="flex flex-wrap gap-2">
        {demoUsers.map(({ id, role, phone }) => (
          <Button
            key={id}
            variant="secondary"
            onClick={() => login({ phone, password: DEMO_PASSWORD })}
          >
            {labels[role]}
          </Button>
        ))}
      </div>
    </section>
  )
}
