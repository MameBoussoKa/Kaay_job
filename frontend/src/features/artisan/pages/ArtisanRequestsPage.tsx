import { Inbox } from 'lucide-react'
import { PageMessage } from '@/components/ui/PageMessage'

export function ArtisanRequestsPage() {
  return (
    <PageMessage icon={Inbox} title="Demandes des clients">
      <p>La liste des demandes à accepter ou refuser arrive à l'étape 5.</p>
    </PageMessage>
  )
}
