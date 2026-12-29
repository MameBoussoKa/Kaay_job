import type { Place } from '../types'

/** Quartiers et villes de la région de Dakar, avec un point central approximatif. */
export const districts: Place[] = [
  { id: 'almadies', name: 'Almadies', lat: 14.744, lng: -17.518 },
  { id: 'fann', name: 'Fann, Point E', lat: 14.695, lng: -17.462 },
  { id: 'grand-dakar', name: 'Grand Dakar', lat: 14.704, lng: -17.453 },
  { id: 'grand-yoff', name: 'Grand Yoff', lat: 14.736, lng: -17.448 },
  { id: 'guediawaye', name: 'Guédiawaye', lat: 14.777, lng: -17.4 },
  { id: 'keur-massar', name: 'Keur Massar', lat: 14.783, lng: -17.311 },
  { id: 'liberte', name: 'Liberté 6', lat: 14.727, lng: -17.46 },
  { id: 'medina', name: 'Médina', lat: 14.679, lng: -17.449 },
  { id: 'ngor', name: 'Ngor', lat: 14.747, lng: -17.511 },
  { id: 'ouakam', name: 'Ouakam', lat: 14.724, lng: -17.49 },
  { id: 'parcelles', name: 'Parcelles Assainies', lat: 14.757, lng: -17.44 },
  { id: 'pikine', name: 'Pikine', lat: 14.755, lng: -17.393 },
  { id: 'plateau', name: 'Plateau', lat: 14.668, lng: -17.434 },
  { id: 'rufisque', name: 'Rufisque', lat: 14.716, lng: -17.273 },
  { id: 'sacre-coeur', name: 'Sacré-Cœur', lat: 14.716, lng: -17.466 },
  { id: 'yoff', name: 'Yoff', lat: 14.756, lng: -17.471 },
]

export function findDistrictById(id: string | null) {
  return districts.find((district) => district.id === id)
}
