import { MapPinOff } from 'lucide-react'
import { paths } from '@/app/paths'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { PageMessage } from '@/components/ui/PageMessage'

export function NotFoundPage() {
  return (
    <PageMessage
      icon={MapPinOff}
      title="Cette page n'existe pas"
      action={<ButtonLink to={paths.home}>Retour à l'accueil</ButtonLink>}
    >
      <p>Vérifiez l'adresse ou repartez de l'accueil.</p>
    </PageMessage>
  )
}
