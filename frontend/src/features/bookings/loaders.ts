import { getSessionUser } from '@/services/auth'
import { fetchClientBookings } from '@/services/bookings'

export async function bookingsLoader() {
  const user = getSessionUser()
  return { bookings: user ? await fetchClientBookings(user.id) : [] }
}
