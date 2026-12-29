import { type FormEvent, useState } from 'react'

export type FormErrors = Partial<Record<string, string>>

type SubmitOptions = {
  validate: (values: Record<string, string>) => FormErrors
  submit: (values: Record<string, string>) => Promise<void>
}

/** Envoi d'un formulaire : contrôle les champs, affiche les erreurs, bloque le double envoi. */
export function useSubmit({ validate, submit }: SubmitOptions) {
  const [errors, setErrors] = useState<FormErrors>({})
  const [formError, setFormError] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return

    const form = event.currentTarget
    const values = Object.fromEntries(
      [...new FormData(form)].map(([key, value]) => [key, String(value)]),
    )
    const newErrors = validate(values)
    setErrors(newErrors)
    setFormError('')

    const firstInvalid = [...form.elements].find(
      (element) => newErrors[element.getAttribute('name') ?? ''],
    )
    if (firstInvalid instanceof HTMLElement) {
      firstInvalid.focus()
      return
    }

    setPending(true)
    try {
      await submit(values)
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Une erreur est survenue.')
    } finally {
      setPending(false)
    }
  }

  return { errors, formError, pending, handleSubmit }
}
