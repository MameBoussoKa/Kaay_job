import { CloudOff } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { PageMessage } from '@/components/ui/PageMessage'

export function ErrorPage() {
  return (
    <PageMessage
      icon={CloudOff}
      title="La page n'a pas pu s'afficher"
      action={<Button onClick={() => window.location.reload()}>Réessayer</Button>}
    >
      <p>Vérifiez votre connexion internet, puis réessayez.</p>
    </PageMessage>
  )
}
