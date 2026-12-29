import { describe, expect, it } from 'vitest'
import { distanceInKm, formatDistance } from './distance'

describe('distance', () => {
  it('calcule la distance entre Dakar et Thiès', () => {
    const dakar = { lat: 14.6937, lng: -17.4441 }
    const thies = { lat: 14.7894, lng: -16.926 }
    expect(distanceInKm(dakar, thies)).toBeCloseTo(56.7, 0)
  })

  it.each([
    [0.01, '100 m'],
    [0.84, '800 m'],
    [0.97, '1 km'],
    [2.34, '2,3 km'],
  ])('affiche %s km comme « %s »', (km, expected) => {
    expect(formatDistance(km)).toBe(expected)
  })
})
