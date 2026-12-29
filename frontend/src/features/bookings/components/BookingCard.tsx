import { CalendarDays, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { providerPath } from '@/app/paths'
import { ProviderAvatar } from '@/features/providers/components/ProviderAvatar'
import { formatWeekday } from '@/lib/dates'
import { slotName } from '../data/slots'
import type { Booking } from '../types'
import { BookingReview } from './BookingReview'
import { CancelBooking } from './CancelBooking'
import { StatusBadge } from './StatusBadge'

export function BookingCard({ booking }: { booking: Booking }) {
  const { id, providerId, providerName, service, day, slot, address, status } = booking
  const canCancel = status === 'requested' || status === 'accepted'

  return (
    <article className="rounded-xl bg-sun-soft p-4 sm:p-5">
      <div className="flex items-start gap-4">
        <ProviderAvatar name={providerName} />
        <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold">{service}</h3>
            <p>
              avec{' '}
              <Link
                to={providerPath(providerId)}
                className="font-medium text-brand underline underline-offset-4"
              >
                {providerName}
              </Link>
            </p>
          </div>
          <StatusBadge status={status} />
        </div>
      </div>
      <ul className="mt-4 grid gap-2">
        <li className="flex items-center gap-2">
          <CalendarDays className="size-5 shrink-0" aria-hidden />
          <span className="first-letter:uppercase">
            {formatWeekday(day)}, {slotName(slot).toLowerCase()}
          </span>
        </li>
        <li className="flex items-center gap-2">
          <MapPin className="size-5 shrink-0" aria-hidden />
          {address}
        </li>
      </ul>
      {(canCancel || status === 'done') && (
        <div className="mt-4">
          {canCancel ? (
            <CancelBooking bookingId={id} />
          ) : (
            <BookingReview booking={booking} />
          )}
        </div>
      )}
    </article>
  )
}
