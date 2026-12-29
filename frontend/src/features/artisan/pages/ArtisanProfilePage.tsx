import { UserRound } from 'lucide-react'
import { PageMessage } from '@/components/ui/PageMessage'

export function ArtisanProfilePage() {
  return (
    <PageMessage icon={UserRound} title="Mon profil">
      <p>La fiche de l'artisan, visible par les clients, arrive à l'étape 5.</p>
    </PageMessage>
  )
}
