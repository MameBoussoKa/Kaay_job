import { BadgeCheck } from 'lucide-react'
import { PageMessage } from '@/components/ui/PageMessage'

export function AdminVerificationsPage() {
  return (
    <PageMessage icon={BadgeCheck} title="Profils à vérifier">
      <p>La validation des profils d'artisans arrive à l'étape 5.</p>
    </PageMessage>
  )
}
