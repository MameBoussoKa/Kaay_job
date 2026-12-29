import { CalendarCheck, CircleCheck } from 'lucide-react'
import { useLoaderData, useLocation } from 'react-router'
import { paths } from '@/app/paths'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { PageHeader } from '@/components/ui/PageHeader'
import { PageMessage } from '@/components/ui/PageMessage'
import { BookingCard } from '../components/BookingCard'
import type { bookingsLoader } from '../loaders'
import type { Booking } from '../types'

function isActive({ status }: Booking) {
  return status === 'requested' || status === 'accepted'
}

export function BookingsPage() {
  const { bookings } = useLoaderData<typeof bookingsLoader>()
  const { state } = useLocation()

  if (bookings.length === 0) {
    return (
      <PageMessage
        icon={CalendarCheck}
        title="Mes réservations"
        action={<ButtonLink to={paths.search}>Trouver un artisan</ButtonLink>}
      >
        <p>Vous n'avez pas encore de réservation.</p>
      </PageMessage>
    )
  }

  const groups = [
    { title: 'À venir', items: bookings.filter(isActive).reverse() },
    { title: 'Passées', items: bookings.filter((booking) => !isActive(booking)) },
  ].filter(({ items }) => items.length > 0)

  return (
    <>
      <PageHeader title="Mes réservations" />
      <div className="container-page grid gap-10 py-8 sm:py-12">
        {state?.sentTo && (
          <p
            role="status"
            className="flex items-center gap-3 rounded-xl bg-brand p-4 text-lg text-white"
          >
            <CircleCheck className="size-6 shrink-0" aria-hidden />
            Demande envoyée à {state.sentTo}.
          </p>
        )}
        {groups.map(({ title, items }) => (
          <section key={title}>
            <h2 className="mb-4 text-2xl">{title}</h2>
            <ul className="grid items-start gap-4 lg:grid-cols-2">
              {items.map((booking) => (
                <li key={booking.id}>
                  <BookingCard booking={booking} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
