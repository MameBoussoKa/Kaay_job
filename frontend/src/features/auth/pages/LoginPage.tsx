import { Link, useLocation } from 'react-router'
import { paths } from '@/app/paths'
import { Button } from '@/components/ui/Button'
import { FormError } from '@/components/ui/FormError'
import { PasswordField } from '@/components/ui/PasswordField'
import { useSubmit } from '@/hooks/useSubmit'
import { AuthPage } from '../components/AuthPage'
import { DemoAccounts } from '../components/DemoAccounts'
import { PhoneField } from '../components/PhoneField'
import { useAuth } from '../hooks/useAuth'
import { parsePhone } from '../lib/phone'
import { validateLogin } from '../lib/validation'

export function LoginPage() {
  const { login } = useAuth()
  const { search } = useLocation()
  const { errors, formError, pending, handleSubmit } = useSubmit({
    validate: validateLogin,
    submit: ({ phone = '', password = '' }) =>
      login({ phone: parsePhone(phone) ?? '', password }),
  })

  return (
    <AuthPage title="Connexion" subtitle="Retrouvez vos réservations et vos demandes.">
      <form onSubmit={handleSubmit} noValidate className="grid gap-5">
        <PhoneField error={errors.phone} />
        <PasswordField
          id="password"
          label="Mot de passe"
          autoComplete="current-password"
          error={errors.password}
        />
        <FormError message={formError} />
        <Button type="submit" disabled={pending} className="text-lg">
          Se connecter
        </Button>
      </form>
      <p className="mt-4">
        Pas encore de compte ?{' '}
        <Link
          to={paths.register + search}
          className="inline-flex min-h-11 items-center font-medium text-brand underline underline-offset-4"
        >
          Créer un compte
        </Link>
      </p>
      <DemoAccounts />
    </AuthPage>
  )
}
