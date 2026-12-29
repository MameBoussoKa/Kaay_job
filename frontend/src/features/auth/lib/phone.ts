/** Garde les 9 chiffres d'un mobile sénégalais, ou renvoie `null` si le numéro est faux. */
export function parsePhone(input: string) {
  const digits = input.replace(/[\s.()-]/g, '').replace(/^(\+221|00221)/, '')
  return /^7\d{8}$/.test(digits) ? digits : null
}

/** 771234567 devient 77 123 45 67. */
export function formatPhone(phone: string) {
  return phone.replace(/^(\d{2})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4')
}
