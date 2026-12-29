import type { FormErrors } from '@/hooks/useSubmit'
import { parsePhone } from './phone'

export const PASSWORD_MIN_LENGTH = 8

export function validateLogin(values: Record<string, string>): FormErrors {
  const errors: FormErrors = {}
  if (!parsePhone(values.phone ?? '')) {
    errors.phone = 'Entrez un numéro à 9 chiffres, par exemple 77 123 45 67.'
  }
  if (!values.password) errors.password = 'Entrez votre mot de passe.'
  return errors
}

export function validateRegistration(values: Record<string, string>): FormErrors {
  const errors = validateLogin(values)
  if ((values.name ?? '').trim().length < 2) errors.name = 'Entrez votre nom.'
  if ((values.password ?? '').length < PASSWORD_MIN_LENGTH) {
    errors.password = `Choisissez au moins ${PASSWORD_MIN_LENGTH} caractères.`
  }
  if (values.role === 'artisan') {
    if (!values.tradeId) errors.tradeId = 'Choisissez votre métier.'
    if (!values.districtId) errors.districtId = 'Choisissez votre quartier.'
  }
  return errors
}
