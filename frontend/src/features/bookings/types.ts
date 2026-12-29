import type { Review } from '@/features/reviews/types'

/** Demandée, puis acceptée ou refusée, puis terminée. Le client peut annuler avant la fin. */
export type BookingStatus = 'requested' | 'accepted' | 'declined' | 'done' | 'cancelled'

export type BookingSlot = 'morning' | 'afternoon' | 'evening'

export type BookingRequest = {
  providerId: string
  service: string
  /** Date au format AAAA-MM-JJ. */
  day: string
  slot: BookingSlot
  address: string
  details: string
}

export type Booking = BookingRequest & {
  id: string
  clientId: string
  clientName: string
  providerName: string
  tradeId: string
  status: BookingStatus
  /** Possible seulement quand la prestation est terminée. */
  review: Review | null
}
