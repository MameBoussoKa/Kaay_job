import { LayoutDashboard } from 'lucide-react'
import { PageMessage } from '@/components/ui/PageMessage'

export function AdminOverviewPage() {
  return (
    <PageMessage icon={LayoutDashboard} title="Vue d'ensemble">
      <p>Les chiffres de la plateforme arrivent à l'étape 5.</p>
    </PageMessage>
  )
}
