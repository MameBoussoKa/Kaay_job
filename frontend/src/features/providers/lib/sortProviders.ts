import { distanceInKm } from '@/features/location/lib/distance'
import type { Coordinates } from '@/features/location/types'
import type { Provider, ProviderWithDistance } from '../types'

/** Classe du plus proche au plus éloigné, ou par note si le lieu est inconnu. */
export function sortProviders(
  providers: Provider[],
  from?: Coordinates,
): ProviderWithDistance[] {
  return providers
    .map((provider) => ({
      ...provider,
      distanceKm: from ? distanceInKm(from, provider) : null,
    }))
    .sort((a, b) =>
      a.distanceKm !== null && b.distanceKm !== null
        ? a.distanceKm - b.distanceKm
        : (b.rating ?? 0) - (a.rating ?? 0),
    )
}
