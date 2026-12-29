import type { User } from '@/features/auth/types'
import type { Booking, BookingRequest } from '@/features/bookings/types'
import type { Review } from '@/features/reviews/types'
import { isoDay } from '@/lib/dates'
import { createDemoBookings } from './mocks/bookings'
import { mockProviders } from './mocks/providers'

/**
 * Réservations simulées et gardées sur l'appareil, à remplacer par l'API.
 * Le backend devra refaire tous les contrôles : statut, client et date.
 */
const STORAGE_KEY = 'kaayjob.bookings'

let memory: Booking[] | null = null

function readAll(): Booking[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as
      Booking[] | null
    if (Array.isArray(saved)) return saved
  } catch {
    // Stockage absent ou illisible : on repart des données en mémoire.
  }
  memory ??= createDemoBookings()
  return memory
}

function writeAll(bookings: Booking[]) {
  memory = bookings
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
  } catch {
    // Stockage indisponible : les réservations durent jusqu'au rechargement.
  }
}

function updateBooking(id: string, change: (booking: Booking) => Booking) {
  const bookings = readAll()
  if (!bookings.some((booking) => booking.id === id)) {
    throw new Error('Cette réservation est introuvable.')
  }
  writeAll(bookings.map((booking) => (booking.id === id ? change(booking) : booking)))
}

/** Réservations d'un client, de la plus récente à la plus ancienne. */
export async function fetchClientBookings(clientId: string): Promise<Booking[]> {
  return readAll()
    .filter((booking) => booking.clientId === clientId)
    .sort((a, b) => b.day.localeCompare(a.day))
}

export async function createBooking(client: User, request: BookingRequest) {
  const provider = mockProviders.find(({ id }) => id === request.providerId)
  if (!provider) throw new Error("Cet artisan n'est plus disponible.")

  const booking: Booking = {
    ...request,
    id: `booking-${Date.now()}`,
    clientId: client.id,
    clientName: client.name,
    providerName: provider.name,
    tradeId: provider.tradeId,
    status: 'requested',
    review: null,
  }
  writeAll([...readAll(), booking])
}

export async function cancelBooking(id: string) {
  updateBooking(id, (booking) => {
    if (booking.status !== 'requested' && booking.status !== 'accepted') {
      throw new Error('Cette réservation ne peut plus être annulée.')
    }
    return { ...booking, status: 'cancelled' }
  })
}

export async function reviewBooking(id: string, rating: number, comment: string) {
  updateBooking(id, (booking) => {
    if (booking.status !== 'done' || booking.review) {
      throw new Error('Vous ne pouvez pas donner un avis sur cette réservation.')
    }
    const review: Review = {
      id: `review-${id}`,
      author: shortName(booking.clientName),
      rating,
      comment,
      date: isoDay(),
    }
    return { ...booking, review }
  })
}

/** Avis laissés depuis le site pour un artisan. */
export function readProviderReviews(providerId: string): Review[] {
  return readAll().flatMap((booking) =>
    booking.providerId === providerId && booking.review ? [booking.review] : [],
  )
}

/** « Astou Ndiaye » devient « Astou N. » : le nom complet du client n'est pas public. */
function shortName(name: string) {
  const [first = '', ...others] = name.trim().split(/\s+/)
  const initial = others.at(-1)?.[0]
  return initial ? `${first} ${initial.toUpperCase()}.` : first
}
