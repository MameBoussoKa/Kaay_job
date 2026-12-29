import { Button } from '@/components/ui/Button'
import { ChoiceField } from '@/components/ui/ChoiceField'
import { FormError } from '@/components/ui/FormError'
import { SelectField } from '@/components/ui/SelectField'
import { TextAreaField } from '@/components/ui/TextAreaField'
import { TextField } from '@/components/ui/TextField'
import { useSubmit } from '@/hooks/useSubmit'
import { isoDay } from '@/lib/dates'
import { isSlot, slots } from '../data/slots'
import { validateBooking } from '../lib/validateBooking'
import type { BookingRequest } from '../types'

const OTHER_SERVICE = 'Autre besoin'

type BookingFormProps = {
  services: string[]
  onSubmit: (request: Omit<BookingRequest, 'providerId'>) => Promise<void>
}

export function BookingForm({ services, onSubmit }: BookingFormProps) {
  const { errors, formError, pending, handleSubmit } = useSubmit({
    validate: validateBooking,
    submit: async ({ service = '', day = '', slot, address = '', details = '' }) => {
      if (!isSlot(slot)) return
      await onSubmit({
        service,
        day,
        slot,
        address: address.trim(),
        details: details.trim(),
      })
    },
  })

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-6">
      <SelectField
        id="service"
        label="De quoi avez-vous besoin ?"
        placeholder="Choisir un service"
        options={[...services, OTHER_SERVICE].map((name) => ({ id: name, name }))}
        error={errors.service}
      />
      <TextField
        id="day"
        label="Quel jour ?"
        type="date"
        min={isoDay()}
        error={errors.day}
      />
      <ChoiceField
        id="slot"
        label="À quel moment ?"
        options={slots}
        error={errors.slot}
      />
      <TextField
        id="address"
        label="Où ?"
        placeholder="Quartier, rue ou point de repère"
        autoComplete="street-address"
        maxLength={200}
        error={errors.address}
      />
      <TextAreaField id="details" label="Plus de détails (facultatif)" maxLength={500} />
      <FormError message={formError} />
      <Button type="submit" disabled={pending} className="text-lg">
        Envoyer ma demande
      </Button>
    </form>
  )
}
