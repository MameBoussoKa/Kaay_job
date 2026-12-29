import type { ReactNode } from 'react'

type FieldProps = {
  id: string
  label: string
  error?: string
  hint?: string
  children: ReactNode
}

/** Libellé, champ, puis aide ou message d'erreur. */
export function Field({ id, label, error, hint, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      {children}
      {(error || hint) && (
        <p id={`${id}-help`} className={`mt-1.5 ${error ? 'text-error' : 'text-muted'}`}>
          {error || hint}
        </p>
      )}
    </div>
  )
}
