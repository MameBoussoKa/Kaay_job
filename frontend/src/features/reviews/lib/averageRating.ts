import type { Review } from '../types'

export function averageRating(reviews: Review[]) {
  if (reviews.length === 0) return null
  return reviews.reduce((sum, { rating }) => sum + rating, 0) / reviews.length
}
