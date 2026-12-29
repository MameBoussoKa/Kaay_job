import { Hammer, Search } from 'lucide-react'
import type { Registration } from '../types'

export type RegistrationRole = Registration['role']

const options = [
  { role: 'client', label: 'Je cherche un artisan', icon: Search },
  { role: 'artisan', label: 'Je suis artisan', icon: Hammer },
] as const

type RolePickerProps = {
  value: RegistrationRole
  onChange: (role: RegistrationRole) => void
}

export function RolePicker({ value, onChange }: RolePickerProps) {
  return (
    <fieldset>
      <legend className="mb-2 font-medium">Vous êtes ici pour quoi ?</legend>
      <div className="grid grid-cols-2 gap-3">
        {options.map(({ role, label, icon: Icon }) => (
          <label
            key={role}
            className="flex cursor-pointer flex-col gap-3 rounded-xl border-2 border-line p-4 font-medium has-checked:border-ink has-checked:bg-sun has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
          >
            <input
              type="radio"
              name="role"
              value={role}
              checked={value === role}
              onChange={() => onChange(role)}
              className="sr-only"
            />
            <Icon className="size-6" aria-hidden />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
