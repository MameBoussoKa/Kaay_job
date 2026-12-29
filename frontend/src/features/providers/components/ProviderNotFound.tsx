import { UserRoundX } from 'lucide-react'
import { paths } from '@/app/paths'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { PageMessage } from '@/components/ui/PageMessage'

export function ProviderNotFound() {
  return (
    <PageMessage
      icon={UserRoundX}
      title="Artisan introuvable"
      action={<ButtonLink to={paths.search}>Chercher un artisan</ButtonLink>}
    >
      <p>Ce profil n'existe pas ou n'est plus en ligne.</p>
    </PageMessage>
  )
}
