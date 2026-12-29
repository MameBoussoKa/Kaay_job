import 'leaflet/dist/leaflet.css'
import { divIcon, latLngBounds } from 'leaflet'
import { useEffect, useState } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { Link } from 'react-router'
import { providerPath } from '@/app/paths'
import type { Coordinates, Place } from '@/features/location/types'
import type { Provider } from '@/features/providers/types'

const providerIcon = divIcon({
  className: '',
  html: `<svg viewBox="0 0 32 40" width="32" height="40"><path d="M16 39C7 28 1 23 1 15.5a15 15 0 0 1 30 0C31 23 25 28 16 39z" class="fill-brand stroke-white" stroke-width="2"/><circle cx="16" cy="15.5" r="6" class="fill-sun"/></svg>`,
  iconSize: [32, 40],
  iconAnchor: [16, 39],
  popupAnchor: [0, -36],
})

const placeIcon = divIcon({
  className: 'rounded-full border-4 border-white bg-clay shadow-md',
  iconSize: [24, 24],
})

function FitToPoints({ points }: { points: Coordinates[] }) {
  const map = useMap()
  const key = points.map(({ lat, lng }) => `${lat},${lng}`).join(';')

  useEffect(() => {
    if (!key) return
    const positions = key.split(';').map((point) => {
      const [lat = 0, lng = 0] = point.split(',').map(Number)
      return [lat, lng] as [number, number]
    })
    // Sans animation : Leaflet échoue si la page change pendant le mouvement.
    map.fitBounds(latLngBounds(positions), {
      padding: [48, 48],
      maxZoom: 14,
      animate: false,
    })
  }, [map, key])

  return null
}

type ProviderMapProps = {
  providers: Provider[]
  place?: Place
  className?: string
}

export default function ProviderMap({
  providers,
  place,
  className = '',
}: ProviderMapProps) {
  const [tilesFailed, setTilesFailed] = useState(false)
  const points = place ? [...providers, place] : providers

  return (
    // `isolate` garde les couches de Leaflet sous le menu du téléphone.
    <div className={`relative isolate overflow-hidden rounded-xl ${className}`}>
      <MapContainer
        center={[14.72, -17.45]}
        zoom={12}
        scrollWheelZoom={false}
        className="size-full bg-line! font-sans!"
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          maxZoom={19}
          eventHandlers={{
            tileerror: () => setTilesFailed(true),
            tileload: () => setTilesFailed(false),
          }}
        />
        <FitToPoints points={points} />
        {place && (
          <Marker
            position={place}
            icon={placeIcon}
            title="Vous êtes ici"
            alt="Vous êtes ici"
          >
            <Popup>Vous êtes ici</Popup>
          </Marker>
        )}
        {providers.map((provider) => (
          <Marker
            key={provider.id}
            position={provider}
            icon={providerIcon}
            title={provider.name}
            alt={provider.name}
          >
            <Popup>
              <span className="block text-base font-medium">{provider.name}</span>
              <span className="block">{provider.district}</span>
              <Link
                to={providerPath(provider.id)}
                className="flex min-h-11 items-center font-medium text-brand! underline"
              >
                Voir le profil
              </Link>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      {tilesFailed && (
        <p
          role="status"
          className="absolute inset-x-3 top-3 z-1000 ml-12 rounded-lg bg-white px-3 py-2 text-sm"
        >
          Le fond de carte ne charge pas. Vérifiez votre connexion.
        </p>
      )}
    </div>
  )
}
