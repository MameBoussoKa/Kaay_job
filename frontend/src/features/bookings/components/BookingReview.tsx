import { useState } from 'react'
import { useRevalidator } from 'react-router'
import { Button } from '@/components/ui/Button'
import { ReviewForm } from '@/features/reviews/components/ReviewForm'
import { reviewBooking } from '@/services/bookings'
import type { Booking } from '../types'

/** Avis d'une prestation terminée : à donner, ou déjà donné. */
export function BookingReview({ booking }: { booking: Booking }) {
  const [open, setOpen] = useState(false)
  const { revalidate } = useRevalidator()

  async function publish(rating: number, comment: string) {
    await reviewBooking(booking.id, rating, comment)
    await revalidate()
  }

  if (booking.review) {
    return (
      <p className="font-medium">
        Vous avez donné {booking.review.rating} sur 5. Merci !
      </p>
    )
  }
  if (open) return <ReviewForm onSubmit={publish} onCancel={() => setOpen(false)} />
  return <Button onClick={() => setOpen(true)}>Donner mon avis</Button>
}
