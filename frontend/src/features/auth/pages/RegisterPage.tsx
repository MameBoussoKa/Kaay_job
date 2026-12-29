import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { paths } from '@/app/paths'
import { Button } from '@/components/ui/Button'
import { FormError } from '@/components/ui/FormError'
import { PasswordField } from '@/components/ui/PasswordField'
import { SelectField } from '@/components/ui/SelectField'
import { TextField } from '@/components/ui/TextField'
import { districts } from '@/features/location/data/districts'
import { trades } from '@/features/needs/data/trades'
import { useSubmit } from '@/hooks/useSubmit'
import { AuthPage } from '../components/AuthPage'
import { PhoneField } from '../components/PhoneField'
import { type RegistrationRole, RolePicker } from '../components/RolePicker'
import { useAuth } from '../hooks/useAuth'
import { parsePhone } from '../lib/phone'
import { PASSWORD_MIN_LENGTH, validateRegistration } from '../lib/validation'

export function RegisterPage() {
  const { register } = useAuth()
  const [searchParams] = useSearchParams()
  const [role, setRole] = useState<RegistrationRole>(
    searchParams.get('role') === 'artisan' ? 'artisan' : 'client',
  )
  const { errors, formError, pending, handleSubmit } = useSubmit({
    validate: validateRegistration,
    submit: ({ name = '', phone = '', password = '', tradeId, districtId }) =>
      register({
        name: name.trim(),
        phone: parsePhone(phone) ?? '',
        password,
        role,
        ...(role === 'artisan' && { tradeId, districtId }),
      }),
  })

  return (
    <AuthPage
      title="Créer un compte"
      subtitle="Quelques informations suffisent pour commencer."
    >
      <form onSubmit={handleSubmit} noValidate className="grid gap-5">
        <RolePicker value={role} onChange={setRole} />
        <TextField
          id="name"
          label="Nom complet"
          autoComplete="name"
          error={errors.name}
        />
        <PhoneField error={errors.phone} />
        {role === 'artisan' && (
          <>
            <SelectField
              id="tradeId"
              label="Métier"
              placeholder="Choisir mon métier"
              options={trades}
              error={errors.tradeId}
            />
            <SelectField
              id="districtId"
              label="Quartier"
              placeholder="Choisir mon quartier"
              options={districts}
              error={errors.districtId}
            />
          </>
        )}
        <PasswordField
          id="password"
          label="Mot de passe"
          autoComplete="new-password"
          error={errors.password}
          hint={`Au moins ${PASSWORD_MIN_LENGTH} caractères.`}
        />
        <FormError message={formError} />
        <Button type="submit" disabled={pending} className="text-lg">
          Créer mon compte
        </Button>
      </form>
      <p className="mt-4">
        Déjà un compte ?{' '}
        <Link
          to={`${paths.login}?${searchParams}`}
          className="inline-flex min-h-11 items-center font-medium text-brand underline underline-offset-4"
        >
          Se connecter
        </Link>
      </p>
    </AuthPage>
  )
}
