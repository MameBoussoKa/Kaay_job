import type { LoaderFunctionArgs } from 'react-router'
import { findTradeById } from '@/features/needs/data/trades'
import { fetchProviderById, fetchProvidersByTrade } from '@/services/providers'

export async function searchLoader({ request }: LoaderFunctionArgs) {
  const tradeId = new URL(request.url).searchParams.get('metier')
  const trade = findTradeById(tradeId)
  return {
    tradeId: trade?.id,
    providers: trade ? await fetchProvidersByTrade(trade.id) : [],
  }
}

export async function providerLoader({ params }: LoaderFunctionArgs) {
  return { provider: await fetchProviderById(params.providerId ?? '') }
}
