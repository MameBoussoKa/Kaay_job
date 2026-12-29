import type { User } from '@/features/auth/types'

/** Comptes d'essai, un par rôle. À supprimer quand l'API de connexion sera branchée. */
export const DEMO_PASSWORD = 'kaayjob2026'

export const demoUsers: User[] = [
  { id: 'demo-client', name: 'Astou Ndiaye', phone: '770000001', role: 'client' },
  {
    id: 'demo-artisan',
    name: 'Moussa Diop',
    phone: '770000002',
    role: 'artisan',
    tradeId: 'plombier',
    districtId: 'medina',
  },
  { id: 'demo-admin', name: 'Admin KaayJob', phone: '770000003', role: 'admin' },
]
