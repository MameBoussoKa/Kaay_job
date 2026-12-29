import { useState } from 'react'
import { useRevalidator } from 'react-router'
import { Button } from '@/components/ui/Button'
import { FormError } from '@/components/ui/FormError'
import { useAction } from '@/hooks/useAction'
import { cancelBooking } from '@/services/bookings'

/** Annulation en deux temps, pour éviter une erreur de clic. */
export function CancelBooking({ bookingId }: { bookingId: string }) {
  const [confirming, setConfirming] = useState(false)
  const { revalidate } = useRevalidator()
  const { pending, error, run } = useAction(async () => {
    await cancelBooking(bookingId)
    await revalidate()
  })

  if (!confirming) {
    return (
      <Button variant="secondary" onClick={() => setConfirming(true)}>
        Annuler
      </Button>
    )
  }

  return (
    <div role="group" aria-label="Confirmer l'annulation">
      <p className="mb-3 font-medium">Annuler cette réservation ?</p>
      <div className="flex flex-wrap gap-2">
        <Button onClick={run} disabled={pending}>
          Oui, annuler
        </Button>
        <Button variant="secondary" onClick={() => setConfirming(false)}>
          Non, garder
        </Button>
      </div>
      <FormError message={error} />
    </div>
  )
}
