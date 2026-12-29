import { findDistrictById } from '@/features/location/data/districts'
import type { Provider } from '@/features/providers/types'
import type { Review } from '@/features/reviews/types'

/**
 * Artisans et avis inventés, en attendant le backend.
 * À supprimer quand services/providers.ts appellera la vraie API.
 */

type TradeMock = { description: string; services: string[] }

const tradeMocks: Record<string, TradeMock> = {
  plombier: {
    description: 'Je répare et installe la plomberie des maisons et des appartements.',
    services: ['Réparer une fuite', 'Déboucher une canalisation', 'Poser un sanitaire'],
  },
  electricien: {
    description: 'Je dépanne et installe l’électricité chez les particuliers.',
    services: ['Trouver une panne', 'Poser des prises et lampes', 'Refaire un tableau'],
  },
  froid: {
    description: 'Je répare et entretiens les climatiseurs, frigos et congélateurs.',
    services: ['Entretenir une clim', 'Installer une clim', 'Réparer un frigo'],
  },
  peintre: {
    description: 'Je peins l’intérieur et l’extérieur, avec préparation des murs.',
    services: ['Peindre une pièce', 'Peindre une façade', 'Réparer un enduit'],
  },
  macon: {
    description: 'Je réalise les petits et grands travaux de maçonnerie.',
    services: ['Monter un mur', 'Poser du carrelage', 'Réparer une fissure'],
  },
  menuisier: {
    description: 'Je fabrique et répare les meubles, les portes et les fenêtres.',
    services: ['Réparer une porte', 'Fabriquer un meuble', 'Monter un placard'],
  },
  mecanicien: {
    description: 'Je répare les voitures et les motos, au garage ou sur place.',
    services: ['Faire une vidange', 'Changer des freins', 'Dépanner sur place'],
  },
  couturier: {
    description: 'Je couds des tenues sur mesure et je fais les retouches.',
    services: ['Coudre un boubou', 'Coudre une robe', 'Faire une retouche'],
  },
  menage: {
    description: 'Je nettoie les maisons et les bureaux, une fois ou chaque semaine.',
    services: ['Nettoyer la maison', 'Laver et repasser', 'Nettoyer après travaux'],
  },
  cours: {
    description: 'J’accompagne les élèves du primaire au lycée, à domicile.',
    services: ['Cours de maths', 'Cours de français', 'Préparer le BFEM ou le bac'],
  },
}

/** Nom, métier, quartier, décalage sur la carte, profil vérifié, expérience, nombre d'avis. */
type ProviderRow = [string, string, string, number, number, boolean, number, number]

const rows: ProviderRow[] = [
  ['Moussa Diop', 'plombier', 'medina', 0.003, 0.002, true, 12, 4],
  ['Ibrahima Fall', 'plombier', 'liberte', -0.002, 0.003, true, 8, 3],
  ['Cheikh Sarr', 'plombier', 'parcelles', 0.002, -0.004, false, 3, 0],
  ['Ousmane Ba', 'plombier', 'pikine', -0.003, 0.002, true, 15, 5],
  ['Abdoulaye Ndiaye', 'electricien', 'grand-yoff', 0.002, 0.003, true, 10, 5],
  ['Mamadou Sy', 'electricien', 'plateau', 0.003, -0.002, true, 6, 2],
  ['Pape Gueye', 'electricien', 'guediawaye', -0.002, -0.003, false, 4, 1],
  ['Serigne Mbaye', 'froid', 'ouakam', 0.002, 0.004, true, 9, 4],
  ['Alioune Diouf', 'froid', 'fann', -0.002, 0.002, true, 7, 3],
  ['Babacar Kane', 'froid', 'rufisque', 0.004, 0.002, false, 5, 0],
  ['Lamine Cissé', 'peintre', 'yoff', -0.003, 0.003, true, 11, 3],
  ['Modou Thiam', 'peintre', 'grand-dakar', 0.002, 0.002, false, 4, 2],
  ['Assane Faye', 'peintre', 'keur-massar', 0.003, -0.002, true, 14, 4],
  ['Demba Sow', 'macon', 'pikine', 0.003, 0.004, true, 18, 5],
  ['Idrissa Seck', 'macon', 'ngor', -0.003, 0.002, true, 9, 2],
  ['Malick Diallo', 'macon', 'parcelles', -0.002, 0.003, false, 5, 1],
  ['Amadou Lo', 'menuisier', 'medina', -0.002, -0.001, true, 20, 5],
  ['Khadim Niang', 'menuisier', 'grand-yoff', -0.003, -0.002, true, 7, 3],
  ['Saliou Mbengue', 'menuisier', 'rufisque', -0.002, 0.003, false, 6, 0],
  ['Daouda Camara', 'mecanicien', 'grand-dakar', -0.002, -0.003, true, 13, 4],
  ['Youssou Badji', 'mecanicien', 'yoff', -0.004, -0.002, true, 8, 3],
  ['El Hadji Wade', 'mecanicien', 'guediawaye', 0.003, 0.002, false, 5, 1],
  ['Aminata Diallo', 'couturier', 'medina', 0.001, 0.003, true, 16, 5],
  ['Fatou Ndoye', 'couturier', 'sacre-coeur', 0.002, -0.002, true, 9, 3],
  ['Mame Diarra Fall', 'couturier', 'keur-massar', -0.002, 0.004, false, 3, 0],
  ['Awa Mendy', 'menage', 'almadies', -0.003, 0.004, true, 6, 4],
  ['Rokhaya Diouf', 'menage', 'liberte', 0.003, -0.002, true, 5, 2],
  ['Ndeye Coumba Sène', 'menage', 'plateau', 0.002, 0.001, false, 2, 1],
  ['Mariama Cissokho', 'cours', 'fann', 0.002, -0.003, true, 7, 4],
  ['Omar Sakho', 'cours', 'parcelles', 0.004, 0.002, true, 10, 3],
  ['Sokhna Gaye', 'cours', 'sacre-coeur', -0.003, 0.003, false, 2, 0],
]

const reviewPool: Omit<Review, 'id'>[] = [
  {
    author: 'Astou N.',
    rating: 5,
    comment: 'Travail propre et bien fait.',
    date: '2026-12-14',
  },
  {
    author: 'Khady S.',
    rating: 4,
    comment: 'Bon travail, un peu de retard.',
    date: '2026-12-02',
  },
  {
    author: 'Boubacar D.',
    rating: 5,
    comment: 'Très sérieux, je recommande.',
    date: '2026-11-21',
  },
  { author: 'Seynabou F.', rating: 5, comment: 'Ponctuel et poli.', date: '2026-11-08' },
  {
    author: 'Mor T.',
    rating: 3,
    comment: 'Correct, mais il a fallu revenir.',
    date: '2026-10-27',
  },
  {
    author: 'Bineta G.',
    rating: 4,
    comment: 'Explique bien avant de commencer.',
    date: '2026-10-11',
  },
  { author: 'Samba K.', rating: 5, comment: 'Rapide et efficace.', date: '2026-09-30' },
]

function pickReviews(providerIndex: number, count: number): Review[] {
  return Array.from({ length: count }, (_, i) => {
    const review = reviewPool[(providerIndex + i) % reviewPool.length]!
    return { ...review, id: `${providerIndex}-${i}` }
  }).sort((a, b) => b.date.localeCompare(a.date))
}

function average(reviews: Review[]) {
  if (reviews.length === 0) return null
  return reviews.reduce((sum, { rating }) => sum + rating, 0) / reviews.length
}

export const mockProviders: Provider[] = rows.map(
  ([name, tradeId, districtId, latOffset, lngOffset, verified, years, count], index) => {
    const district = findDistrictById(districtId)!
    const reviews = pickReviews(index, count)
    return {
      id: String(index + 1),
      name,
      tradeId,
      district: district.name,
      lat: district.lat + latOffset,
      lng: district.lng + lngOffset,
      verified,
      yearsOfExperience: years,
      ...tradeMocks[tradeId]!,
      rating: average(reviews),
      reviews,
    }
  },
)
