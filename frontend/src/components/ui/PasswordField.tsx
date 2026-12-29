import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Field } from './Field'
import { fieldProps } from './fieldProps'

type PasswordFieldProps = {
  id: string
  label: string
  autoComplete: 'current-password' | 'new-password'
  error?: string
  hint?: string
}

export function PasswordField({
  id,
  label,
  autoComplete,
  error,
  hint,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOff : Eye
  const { className, ...inputProps } = fieldProps(id, error, hint)

  return (
    <Field id={id} label={label} error={error} hint={hint}>
      <div className="relative">
        <input
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          className={`${className} pr-14`}
          {...inputProps}
        />
        <button
          type="button"
          aria-label={visible ? 'Cacher le mot de passe' : 'Afficher le mot de passe'}
          onClick={() => setVisible(!visible)}
          className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-lg"
        >
          <Icon className="size-5" aria-hidden />
        </button>
      </div>
    </Field>
  )
}
