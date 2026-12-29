import { Star } from 'lucide-react'
import type { Review } from '../types'

const dateFormat = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'long',
  timeZone: 'UTC',
})

export function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return <p className="text-muted">Cet artisan n'a pas encore reçu d'avis.</p>
  }

  return (
    <ul className="divide-y divide-line">
      {reviews.map(({ id, author, rating, comment, date }) => (
        <li key={id} className="py-5 first:pt-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium">{author}</span>
            <span className="flex" role="img" aria-label={`${rating} sur 5`}>
              {[1, 2, 3, 4, 5].map((value) => (
                <Star
                  key={value}
                  strokeWidth={1.5}
                  className={`size-4 ${value <= rating ? 'fill-sun' : 'text-muted'}`}
                  aria-hidden
                />
              ))}
            </span>
            <time dateTime={date} className="text-sm text-muted">
              {dateFormat.format(new Date(date))}
            </time>
          </div>
          <p className="mt-1.5">{comment}</p>
        </li>
      ))}
    </ul>
  )
}
