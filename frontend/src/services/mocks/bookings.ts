import type { Booking } from '@/features/bookings/types'
import { isoDay } from '@/lib/dates'

/** Réservations du compte client d'essai, une par étape. À supprimer avec l'API. */
const client = { clientId: 'demo-client', clientName: 'Astou Ndiaye', details: '' }

export function createDemoBookings(): Booking[] {
  return [
    {
      ...client,
      id: 'demo-1',
      providerId: '5',
      providerName: 'Abdoulaye Ndiaye',
      tradeId: 'electricien',
      service: 'Trouver une panne',
      day: isoDay(2),
      slot: 'morning',
      address: 'Grand Yoff, près du marché',
      status: 'accepted',
      review: null,
    },
    {
      ...client,
      id: 'demo-2',
      providerId: '1',
      providerName: 'Moussa Diop',
      tradeId: 'plombier',
      service: 'Réparer une fuite',
      day: isoDay(-4),
      slot: 'afternoon',
      address: 'Médina, rue 22',
      status: 'done',
      review: null,
    },
    {
      ...client,
      id: 'demo-3',
      providerId: '11',
      providerName: 'Lamine Cissé',
      tradeId: 'peintre',
      service: 'Peindre une pièce',
      day: isoDay(-9),
      slot: 'morning',
      address: 'Yoff, près de la mosquée',
      status: 'declined',
      review: null,
    },
  ]
}
