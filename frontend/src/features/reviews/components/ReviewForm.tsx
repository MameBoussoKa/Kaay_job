import { Button } from '@/components/ui/Button'
import { FormError } from '@/components/ui/FormError'
import { TextAreaField } from '@/components/ui/TextAreaField'
import { useSubmit } from '@/hooks/useSubmit'
import { StarPicker } from './StarPicker'

type ReviewFormProps = {
  onSubmit: (rating: number, comment: string) => Promise<void>
  onCancel: () => void
}

export function ReviewForm({ onSubmit, onCancel }: ReviewFormProps) {
  const { errors, formError, pending, handleSubmit } = useSubmit({
    validate: ({ rating }) => (rating ? {} : { rating: 'Choisissez une note.' }),
    submit: ({ rating, comment = '' }) => onSubmit(Number(rating), comment.trim()),
  })

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <StarPicker id="rating" error={errors.rating} />
      <TextAreaField
        id="comment"
        label="Votre commentaire (facultatif)"
        maxLength={500}
      />
      <FormError message={formError} />
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={pending}>
          Publier mon avis
        </Button>
        <Button variant="secondary" onClick={onCancel}>
          Plus tard
        </Button>
      </div>
    </form>
  )
}
