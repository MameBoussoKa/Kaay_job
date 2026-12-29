import { Star } from 'lucide-react'
import { useState } from 'react'

const labels = ['Très mauvais', 'Mauvais', 'Correct', 'Bien', 'Très bien']

export function StarPicker({ id, error }: { id: string; error?: string }) {
  const [rating, setRating] = useState(0)

  return (
    <fieldset aria-describedby={`${id}-help`}>
      <legend className="mb-1 font-medium">Votre note</legend>
      <div className="flex">
        {labels.map((label, index) => {
          const value = index + 1
          return (
            <label
              key={value}
              className="grid size-12 cursor-pointer place-items-center rounded-lg has-focus-visible:outline-3 has-focus-visible:outline-brand"
            >
              <input
                type="radio"
                name={id}
                value={value}
                checked={rating === value}
                onChange={() => setRating(value)}
                aria-label={`${value} sur 5, ${label}`}
                className="sr-only"
              />
              <Star
                strokeWidth={1.5}
                className={`size-9 ${value <= rating ? 'fill-sun' : 'fill-white'}`}
                aria-hidden
              />
            </label>
          )
        })}
      </div>
      <p id={`${id}-help`} className={`min-h-6 ${error ? 'text-error' : ''}`}>
        {error || labels[rating - 1]}
      </p>
    </fieldset>
  )
}
