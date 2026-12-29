import { TextField } from '@/components/ui/TextField'

export function PhoneField({ error }: { error?: string }) {
  return (
    <TextField
      id="phone"
      label="Numéro de téléphone"
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      placeholder="77 123 45 67"
      error={error}
    />
  )
}
