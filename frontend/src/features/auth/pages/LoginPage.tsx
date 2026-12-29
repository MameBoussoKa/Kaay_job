import { UserRound } from 'lucide-react'
import { PageMessage } from '@/components/ui/PageMessage'

export function LoginPage() {
  return (
    <PageMessage icon={UserRound} title="Connexion">
      <p>Le formulaire de connexion arrive à l'étape 3.</p>
    </PageMessage>
  )
}
