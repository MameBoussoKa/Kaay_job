import type { Coordinates } from '@/features/location/types'
import type { Review } from '@/features/reviews/types'

/** Un artisan, tel que l'API devra le renvoyer. */
export type Provider = Coordinates & {
  id: string
  name: string
  tradeId: string
  district: string
  /** Vrai quand l'administrateur a validé le profil. */
  verified: boolean
  yearsOfExperience: number
  description: string
  services: string[]
  /** Moyenne des avis, ou `null` sans avis. */
  rating: number | null
  reviews: Review[]
}

export type ProviderWithDistance = Provider & { distanceKm: number | null }
