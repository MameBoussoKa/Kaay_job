import { Star } from 'lucide-react'

const ratingFormat = new Intl.NumberFormat('fr-FR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

type RatingSummaryProps = { rating: number | null; count: number }

export function RatingSummary({ rating, count }: RatingSummaryProps) {
  if (rating === null) return <span className="text-muted">Pas encore d'avis</span>

  return (
    <span className="inline-flex items-center gap-1.5">
      <Star className="size-5 fill-sun" strokeWidth={1.5} aria-hidden />
      <span className="font-medium">
        {ratingFormat.format(rating)}
        <span className="sr-only"> sur 5</span>
      </span>
      <span className="text-muted">({count} avis)</span>
    </span>
  )
}
