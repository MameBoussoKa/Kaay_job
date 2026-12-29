import type { FormErrors } from '@/hooks/useSubmit'
import { isoDay } from '@/lib/dates'
import { isSlot } from '../data/slots'

export function validateBooking(values: Record<string, string>): FormErrors {
  const errors: FormErrors = {}
  if (!values.service) errors.service = 'Choisissez un service.'
  if (!values.day) errors.day = 'Choisissez une date.'
  else if (values.day < isoDay())
    errors.day = "Choisissez aujourd'hui ou une date à venir."
  if (!isSlot(values.slot)) errors.slot = 'Choisissez un moment.'
  if (!values.address?.trim()) errors.address = "Indiquez où l'artisan doit venir."
  return errors
}
