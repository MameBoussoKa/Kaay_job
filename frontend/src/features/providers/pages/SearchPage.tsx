import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { paths } from '@/app/paths'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { PageMessage } from '@/components/ui/PageMessage'
import { TradeGrid } from '@/features/needs/components/TradeGrid'
import { findTradeById } from '@/features/needs/data/trades'

export function SearchPage() {
  const [searchParams] = useSearchParams()
  const trade = findTradeById(searchParams.get('metier'))

  if (!trade) {
    return (
      <section className="container-page py-12 sm:py-20">
        <h1 className="mb-6 text-3xl sm:text-4xl">Quel artisan cherchez-vous ?</h1>
        <TradeGrid />
      </section>
    )
  }

  return (
    <PageMessage
      icon={trade.icon}
      title={`${trade.plural} près de chez vous`}
      action={
        <ButtonLink to={paths.search} variant="secondary">
          <Search className="size-5" aria-hidden />
          Changer de métier
        </ButtonLink>
      }
    >
      <p>La liste des artisans et la carte arrivent à l'étape 2.</p>
    </PageMessage>
  )
}
