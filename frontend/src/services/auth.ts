import type { Credentials, Registration, User } from '@/features/auth/types'
import { DEMO_PASSWORD, demoUsers } from './mocks/accounts'

/**
 * Connexion simulée, à remplacer par l'API. Les comptes créés restent en mémoire :
 * aucun mot de passe n'est enregistré sur l'appareil, donc ils disparaissent au
 * rechargement de la page. Seul l'utilisateur connecté est retenu.
 *
 * Les rôles vérifiés dans le front servent à l'affichage. La vraie protection des
 * données devra être faite par le backend.
 */
const SESSION_KEY = 'kaayjob.session'

const accounts = demoUsers.map((user) => ({ user, password: DEMO_PASSWORD }))

function saveSession(user: User) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  } catch {
    // Stockage indisponible : la connexion durera jusqu'au rechargement.
  }
  return user
}

export function getSessionUser(): User | null {
  try {
    const user = JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null') as User | null
    return user && ['client', 'artisan', 'admin'].includes(user.role) ? user : null
  } catch {
    return null
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY)
  } catch {
    // Rien à effacer si le stockage est indisponible.
  }
}

export async function loginUser({ phone, password }: Credentials): Promise<User> {
  const account = accounts.find(
    ({ user, password: expected }) => user.phone === phone && expected === password,
  )
  if (!account) throw new Error('Numéro ou mot de passe incorrect.')
  return saveSession(account.user)
}

export async function registerUser({ password, ...data }: Registration): Promise<User> {
  if (accounts.some(({ user }) => user.phone === data.phone)) {
    throw new Error('Ce numéro a déjà un compte. Connectez-vous.')
  }
  const user: User = { ...data, id: `user-${accounts.length + 1}` }
  accounts.push({ user, password })
  return saveSession(user)
}
