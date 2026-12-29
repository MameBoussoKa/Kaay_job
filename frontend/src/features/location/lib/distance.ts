import type { Coordinates } from '../types'

const EARTH_RADIUS_KM = 6371

function toRadians(degrees: number) {
  return (degrees * Math.PI) / 180
}

/** Distance à vol d'oiseau en kilomètres, avec la formule de Haversine. */
export function distanceInKm(from: Coordinates, to: Coordinates) {
  const latDelta = toRadians(to.lat - from.lat)
  const lngDelta = toRadians(to.lng - from.lng)
  const a =
    Math.sin(latDelta / 2) ** 2 +
    Math.cos(toRadians(from.lat)) *
      Math.cos(toRadians(to.lat)) *
      Math.sin(lngDelta / 2) ** 2
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a))
}

const kmFormat = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })

export function formatDistance(km: number) {
  if (km < 0.95) return `${Math.max(100, Math.round(km * 10) * 100)} m`
  return `${kmFormat.format(km)} km`
}
