import { paths } from '@/app/paths'
import type { Role } from '../types'

const homeByRole: Record<Role, string> = {
  client: paths.home,
  artisan: paths.artisan.requests,
  admin: paths.admin.overview,
}

export function homeOf(role: Role) {
  return homeByRole[role]
}

/** Page demandée avant la connexion. Refuse toute adresse extérieure au site. */
export function safeNextPath(next: string | null) {
  return next && /^\/(?![/\\])/.test(next) ? next : null
}
