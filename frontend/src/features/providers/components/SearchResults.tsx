import { useState } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { PlacePicker } from '@/features/location/components/PlacePicker'
import { useClientPlace } from '@/features/location/hooks/useClientPlace'
import { LazyProviderMap } from '@/features/map/components/LazyProviderMap'
import { sortProviders } from '../lib/sortProviders'
import type { Provider } from '../types'
import { ProviderCard } from './ProviderCard'
import { type ResultsView, ViewSwitch } from './ViewSwitch'

export function SearchResults({ providers }: { providers: Provider[] }) {
  const clientPlace = useClientPlace()
  const [view, setView] = useState<ResultsView>('list')
  const isDesktop = useMediaQuery('(min-width: 64rem)')
  const { place } = clientPlace
  const sorted = sortProviders(providers, place)

  return (
    <>
      <PlacePicker {...clientPlace} />

      <div className="mt-8 mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-lg">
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
            className="h-[60dvh] min-h-80 lg:h-128"
          />
        )}
      </div>
    </>
  )
}
