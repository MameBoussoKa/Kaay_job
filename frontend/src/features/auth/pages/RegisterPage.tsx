import { UserRoundPlus } from 'lucide-react'
import { PageMessage } from '@/components/ui/PageMessage'

export function RegisterPage() {
  return (
    <PageMessage icon={UserRoundPlus} title="Créer un compte">
      <p>L'inscription des clients et des artisans arrive à l'étape 3.</p>
    </PageMessage>
  )
}
