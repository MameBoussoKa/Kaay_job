import { describe, expect, it } from 'vitest'
import { matchTrade } from './matchTrade'

describe('matchTrade', () => {
  it.each([
    ['Mon robinet fuit', 'plombier'],
    ["Je n'ai plus d'EAU", 'plombier'],
    ['Panne de courant dans le salon', 'electricien'],
    ['La lumière ne marche plus', 'electricien'],
    ['Ma clim ne refroidit plus', 'froid'],
    ['Peindre un mur', 'peintre'],
    ['Réparer ma porte', 'menuisier'],
    ['Changer les pneus de ma voiture', 'mecanicien'],
    ['Coudre un boubou', 'couturier'],
    ['Cours de maths pour le BFEM', 'cours'],
  ])('« %s » donne %s', (need, expected) => {
    expect(matchTrade(need)?.id).toBe(expected)
  })

  it.each(['', '   ', 'bonjour', 'un litre de lait'])(
    '« %s » ne donne aucun métier',
    (need) => {
      expect(matchTrade(need)).toBeUndefined()
    },
  )
})
