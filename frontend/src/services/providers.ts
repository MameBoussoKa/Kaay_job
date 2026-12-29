import type { Provider } from '@/features/providers/types'
import { averageRating } from '@/features/reviews/lib/averageRating'
import { readProviderReviews } from './bookings'
import { mockProviders } from './mocks/providers'

/**
 * Seul point d'accès aux artisans. Quand le backend sera prêt, remplacer le contenu
 * de ces deux fonctions par des appels API : aucun écran ne changera.
 */
export async function fetchProvidersByTrade(tradeId: string): Promise<Provider[]> {
  return mockProviders
    .filter((provider) => provider.tradeId === tradeId)
    .map(withRecentReviews)
}

export async function fetchProviderById(id: string): Promise<Provider | undefined> {
  const provider = mockProviders.find((mock) => mock.id === id)
  return provider && withRecentReviews(provider)
}

function withRecentReviews(provider: Provider): Provider {
  const reviews = [...readProviderReviews(provider.id), ...provider.reviews]
  return { ...provider, reviews, rating: averageRating(reviews) }
}
