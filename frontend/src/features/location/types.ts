export type Coordinates = { lat: number; lng: number }

/** L'endroit à partir duquel le client cherche : son quartier ou sa position GPS. */
export type Place = Coordinates & { id: string; name: string }
