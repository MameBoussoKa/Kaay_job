import { BadgeCheck } from 'lucide-react'

export function VerifiedBadge() {
  return (
    <span className="inline-flex items-center gap-1 font-medium text-brand">
      <BadgeCheck className="size-5" aria-hidden />
      Profil vérifié
    </span>
  )
}
