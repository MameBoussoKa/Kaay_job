import { generatePath } from 'react-router'

/** Toutes les adresses du site. Ne jamais écrire une adresse à la main ailleurs. */
export const paths = {
  home: '/',
  search: '/recherche',
  provider: '/artisans/:providerId',
  newBooking: '/artisans/:providerId/reserver',
  bookings: '/reservations',
  login: '/connexion',
  register: '/inscription',
  account: '/compte',
  artisan: {
    requests: '/artisan',
    profile: '/artisan/profil',
  },
  admin: {
    overview: '/admin',
    verifications: '/admin/verifications',
  },
} as const

export function searchPath(tradeId: string) {
  return `${paths.search}?metier=${encodeURIComponent(tradeId)}`
}

export function newBookingPath(providerId: string) {
  return generatePath(paths.newBooking, { providerId })
}

export function providerPath(providerId: string) {
  return generatePath(paths.provider, { providerId })
}

/** Page de connexion, avec la page où revenir ensuite. */
export function loginPath(next: string) {
  return `${paths.login}?suite=${encodeURIComponent(next)}`
}

export const artisanRegisterPath = `${paths.register}?role=artisan`
