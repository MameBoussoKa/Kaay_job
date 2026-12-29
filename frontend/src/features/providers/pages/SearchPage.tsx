import { Link, useLoaderData } from 'react-router'
import { paths } from '@/app/paths'
import { PageHeader } from '@/components/ui/PageHeader'
import { NeedForm } from '@/features/needs/components/NeedForm'
import { TradeGrid } from '@/features/needs/components/TradeGrid'
import { findTradeById } from '@/features/needs/data/trades'
import { SearchResults } from '../components/SearchResults'
import type { searchLoader } from '../loaders'

export function SearchPage() {
  const { tradeId, providers } = useLoaderData<typeof searchLoader>()
  const trade = findTradeById(tradeId ?? null)

  if (!trade) {
    return (
      <>
        <PageHeader title="Quel artisan cherchez-vous ?">
          <div className="max-w-2xl">
            <NeedForm />
          </div>
        </PageHeader>
        <section className="container-page py-10 sm:py-14">
          <h2 className="mb-6 text-2xl sm:text-3xl">Tous les métiers</h2>
          <TradeGrid />
        </section>
      </>
    )
  }

  return (
    <SearchResults title={`${trade.plural} près de chez vous`} providers={providers}>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Link
          to={paths.search}
          className="inline-flex min-h-11 items-center font-medium text-brand underline underline-offset-4"
        >
          Changer de métier
        </Link>
        <p className="text-sm text-muted">
          Artisans et avis d'exemple, en attendant les vrais profils.
        </p>
      </div>
    </SearchResults>
  )
}
