import { generatePath } from 'react-router'

/** Toutes les adresses du site. Ne jamais écrire une adresse à la main ailleurs. */
export const paths = {
  home: '/',
  search: '/recherche',
  provider: '/artisans/:providerId',
  bookings: '/reservations',
  login: '/connexion',
  register: '/inscription',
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

export function providerPath(providerId: string) {
  return generatePath(paths.provider, { providerId })
}
