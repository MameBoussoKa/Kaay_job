import { type Trade, trades } from '../data/trades'

/** Mots courts qui doivent être identiques, pour que « lit » ne reconnaisse pas « litre ». */
const EXACT_MATCH_MAX_LENGTH = 3

function toWords(text: string) {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
}

function matches(word: string, keyword: string) {
  return keyword.length <= EXACT_MATCH_MAX_LENGTH
    ? word === keyword || word === `${keyword}s`
    : word.startsWith(keyword)
}

/** Trouve le métier qui correspond au besoin écrit par le client, ou `undefined`. */
export function matchTrade(need: string): Trade | undefined {
  const words = toWords(need)
  let best: Trade | undefined
  let bestScore = 0

  for (const trade of trades) {
    const score = words.filter((word) =>
      trade.keywords.some((keyword) => matches(word, keyword)),
    ).length
    if (score > bestScore) {
      best = trade
      bestScore = score
    }
  }
  return best
}
