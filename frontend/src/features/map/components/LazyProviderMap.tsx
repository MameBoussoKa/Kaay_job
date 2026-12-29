import { type ComponentProps, lazy, Suspense } from 'react'

const ProviderMap = lazy(() => import('./ProviderMap'))

/** Charge Leaflet seulement quand une carte s'affiche, pour économiser les données mobiles. */
export function LazyProviderMap(props: ComponentProps<typeof ProviderMap>) {
  return (
    <Suspense
      fallback={
        <div className={`grid place-items-center rounded-xl bg-line ${props.className}`}>
          Chargement de la carte…
        </div>
      }
    >
      <ProviderMap {...props} />
    </Suspense>
  )
}
