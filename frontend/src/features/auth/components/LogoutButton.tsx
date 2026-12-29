import { LogOut } from 'lucide-react'
import { useNavigate } from 'react-router'
import { paths } from '@/app/paths'
import { Button } from '@/components/ui/Button'
import { useAuth } from '../hooks/useAuth'

type LogoutButtonProps = {
  /** Sur téléphone, n'affiche que l'icône pour tenir dans l'en-tête. */
  compact?: boolean
}

export function LogoutButton({ compact = false }: LogoutButtonProps) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  async function handleClick() {
    // Quitter la page protégée d'abord, sinon elle renverrait vers la connexion.
    await navigate(paths.home)
    logout()
  }

  return (
    <Button variant="secondary" onClick={handleClick}>
      <LogOut className="size-5" aria-hidden />
      <span className={compact ? 'max-md:sr-only' : ''}>Se déconnecter</span>
    </Button>
  )
}
