import { type ReactNode, useState } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { PlacePicker } from '@/features/location/components/PlacePicker'
import { useClientPlace } from '@/features/location/hooks/useClientPlace'
import { LazyProviderMap } from '@/features/map/components/LazyProviderMap'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { sortProviders } from '../lib/sortProviders'
import type { Provider } from '../types'
import { ProviderCard } from './ProviderCard'
import { type ResultsView, ViewSwitch } from './ViewSwitch'

type SearchResultsProps = {
  title: string
  providers: Provider[]
  /** Note affichée sous les résultats. */
  children?: ReactNode
}

export function SearchResults({ title, providers, children }: SearchResultsProps) {
  const clientPlace = useClientPlace()
  const [view, setView] = useState<ResultsView>('list')
  const isDesktop = useMediaQuery('(min-width: 64rem)')
  const { place } = clientPlace
  const sorted = sortProviders(providers, place)

  return (
    <>
      <PageHeader title={title}>
        <PlacePicker {...clientPlace} />
      </PageHeader>

      <section className="container-page py-8 sm:py-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xl font-medium">
            {place ? `Les plus proches de ${place.name}` : 'Les mieux notés'}
          </p>
          {!isDesktop && <ViewSwitch view={view} onChange={setView} />}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-2">
          {(isDesktop || view === 'list') && (
            <ul className="grid gap-3">
              {sorted.map((provider) => (
                <li key={provider.id}>
                  <ProviderCard provider={provider} />
                </li>
              ))}
            </ul>
          )}
          {(isDesktop || view === 'map') && (
            <LazyProviderMap
              providers={sorted}
              place={place}
              className="h-[60dvh] min-h-80 lg:sticky lg:top-6 lg:h-128"
            />
          )}
        </div>
        {children}
      </section>
    </>
  )
}
