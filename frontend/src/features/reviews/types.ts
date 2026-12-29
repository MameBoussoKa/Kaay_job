export type Review = {
  id: string
  author: string
  /** Note de 1 à 5. */
  rating: number
  comment: string
  /** Date au format AAAA-MM-JJ. */
  date: string
}
