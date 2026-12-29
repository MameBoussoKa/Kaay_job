import { Link, useLoaderData } from 'react-router'
import { paths } from '@/app/paths'
import { TradeGrid } from '@/features/needs/components/TradeGrid'
import { findTradeById } from '@/features/needs/data/trades'
import { SearchResults } from '../components/SearchResults'
import type { searchLoader } from '../loaders'

export function SearchPage() {
  const { tradeId, providers } = useLoaderData<typeof searchLoader>()
  const trade = findTradeById(tradeId ?? null)

  if (!trade) {
    return (
      <section className="container-page py-12 sm:py-20">
        <h1 className="mb-6 text-3xl sm:text-4xl">Quel artisan cherchez-vous ?</h1>
        <TradeGrid />
      </section>
    )
  }

  return (
    <section className="container-page py-8 sm:py-12">
      <h1 className="text-3xl sm:text-4xl">{trade.plural} près de chez vous</h1>
      <Link
        to={paths.search}
        className="mb-4 inline-flex min-h-11 items-center underline underline-offset-4"
      >
        Changer de métier
      </Link>
      <SearchResults providers={providers} />
      <p className="mt-6 text-sm text-muted">
        Artisans et avis d'exemple, en attendant les vrais profils.
      </p>
    </section>
  )
}
