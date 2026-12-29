import { describe, expect, it } from 'vitest'
import { formatPhone, parsePhone } from './phone'

describe('téléphone', () => {
  it.each([
    ['771234567', '771234567'],
    ['77 123 45 67', '771234567'],
    ['+221 77 123 45 67', '771234567'],
    ['00221771234567', '771234567'],
    ['338211234', null],
    ['77 123 45', null],
    ['bonjour', null],
    ['', null],
  ])('« %s » donne %s', (input, expected) => {
    expect(parsePhone(input)).toBe(expected)
  })

  it('affiche le numéro par groupes', () => {
    expect(formatPhone('771234567')).toBe('77 123 45 67')
  })
})
