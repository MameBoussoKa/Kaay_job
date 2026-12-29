import { CalendarCheck } from 'lucide-react'
import { PageMessage } from '@/components/ui/PageMessage'

export function BookingsPage() {
  return (
    <PageMessage icon={CalendarCheck} title="Mes réservations">
      <p>Le suivi des réservations arrive à l'étape 4.</p>
    </PageMessage>
  )
}
