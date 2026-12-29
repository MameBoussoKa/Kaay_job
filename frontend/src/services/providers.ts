import type { Provider } from '@/features/providers/types'
import { mockProviders } from './mocks/providers'

/**
 * Seul point d'accès aux artisans. Quand le backend sera prêt, remplacer le contenu
 * de ces deux fonctions par des appels API : aucun écran ne changera.
 */
export async function fetchProvidersByTrade(tradeId: string): Promise<Provider[]> {
  return mockProviders.filter((provider) => provider.tradeId === tradeId)
}

export async function fetchProviderById(id: string): Promise<Provider | undefined> {
  return mockProviders.find((provider) => provider.id === id)
}
