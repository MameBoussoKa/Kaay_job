import type { BookingSlot } from '../types'

export const slots: { id: BookingSlot; name: string }[] = [
  { id: 'morning', name: 'Matin' },
  { id: 'afternoon', name: 'Après-midi' },
  { id: 'evening', name: 'Soir' },
]

export function isSlot(value: string | undefined): value is BookingSlot {
  return slots.some(({ id }) => id === value)
}

export function slotName(slot: BookingSlot) {
  return slots.find(({ id }) => id === slot)?.name ?? ''
}
