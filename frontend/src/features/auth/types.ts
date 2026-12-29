export type Role = 'client' | 'artisan' | 'admin'

export type User = {
  id: string
  name: string
  /** Numéro sénégalais à 9 chiffres, sans indicatif. */
  phone: string
  role: Role
  /** Renseignés seulement pour un artisan. */
  tradeId?: string
  districtId?: string
}

export type Credentials = { phone: string; password: string }

export type Registration = Credentials &
  Omit<User, 'id' | 'role'> & { role: 'client' | 'artisan' }
