import type { BookingStatus } from '../types'

const statuses: Record<BookingStatus, { label: string; className: string }> = {
  requested: { label: 'En attente de réponse', className: 'bg-sun' },
  accepted: { label: 'Acceptée', className: 'bg-brand text-white' },
  declined: { label: 'Refusée', className: 'bg-line' },
  done: { label: 'Terminée', className: 'bg-white' },
  cancelled: { label: 'Annulée', className: 'bg-line' },
}

export function StatusBadge({ status }: { status: BookingStatus }) {
  const { label, className } = statuses[status]
  return (
    <span className={`rounded-md px-2.5 py-1 text-sm font-medium ${className}`}>
      {label}
    </span>
  )
}
