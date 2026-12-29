import { ChevronRight, MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { providerPath } from '@/app/paths'
import { formatDistance } from '@/features/location/lib/distance'
import { RatingSummary } from '@/features/reviews/components/RatingSummary'
import type { ProviderWithDistance } from '../types'
import { ProviderAvatar } from './ProviderAvatar'
import { VerifiedBadge } from './VerifiedBadge'

export function ProviderCard({ provider }: { provider: ProviderWithDistance }) {
  const { id, name, district, distanceKm, verified, rating, reviews } = provider

  return (
    <Link
      to={providerPath(id)}
      className="flex items-center gap-4 rounded-xl bg-sun-soft p-4 transition-colors hover:bg-sun"
    >
      <ProviderAvatar name={name} className="size-16 text-xl" />
      <div className="min-w-0 flex-1">
        <h2 className="text-lg">{name}</h2>
        <p className="mt-0.5 flex items-center gap-1.5">
          <MapPin className="size-4 shrink-0" aria-hidden />
          <span>
            {district}
            {distanceKm !== null && (
              <span className="font-medium">, à {formatDistance(distanceKm)}</span>
            )}
          </span>
        </p>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          <RatingSummary rating={rating} count={reviews.length} />
          {verified && <VerifiedBadge />}
        </div>
      </div>
      <ChevronRight className="size-6 shrink-0" aria-hidden />
    </Link>
  )
}
