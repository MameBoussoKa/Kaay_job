/** Date locale au format AAAA-MM-JJ, décalée de quelques jours si besoin. */
export function isoDay(offsetInDays = 0) {
  const date = new Date()
  date.setDate(date.getDate() + offsetInDays)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

// AAAA-MM-JJ est lu en UTC : l'affichage doit l'être aussi, sinon le jour peut changer.
const longFormat = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'long',
  timeZone: 'UTC',
})
const weekdayFormat = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
})

/** 14 décembre 2026 */
export function formatLongDay(day: string) {
  return longFormat.format(new Date(day))
}

/** lundi 14 décembre */
export function formatWeekday(day: string) {
  return weekdayFormat.format(new Date(day))
}
