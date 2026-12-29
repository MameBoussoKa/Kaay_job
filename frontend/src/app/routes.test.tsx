import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { routes } from './routes'

function openPage(path: string) {
  render(
    <RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />,
  )
}

beforeAll(() => {
  vi.stubGlobal('scrollTo', vi.fn())
})
afterEach(cleanup)

describe('navigation', () => {
  it.each([
    ['/', 'De quoi avez-vous besoin ?'],
    ['/recherche', 'Quel artisan cherchez-vous ?'],
    ['/recherche?metier=plombier', 'Plombiers près de chez vous'],
    ['/recherche?metier=inconnu', 'Quel artisan cherchez-vous ?'],
    ['/reservations', 'Mes réservations'],
    ['/connexion', 'Connexion'],
    ['/inscription', 'Créer un compte'],
    ['/artisan', 'Demandes des clients'],
    ['/artisan/profil', 'Mon profil'],
    ['/admin', "Vue d'ensemble"],
    ['/admin/verifications', 'Profils à vérifier'],
    ['/nimporte-quoi', "Cette page n'existe pas"],
  ])('%s affiche « %s »', (path, title) => {
    openPage(path)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(title)
  })

  it('mène du besoin écrit au bon métier', async () => {
    const user = userEvent.setup()
    openPage('/')
    await user.type(screen.getByLabelText('Votre besoin'), 'Mon robinet fuit')
    expect(screen.getByText(/Métier trouvé : Plombier/)).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Trouver' }))
    expect(
      await screen.findByRole('heading', { name: 'Plombiers près de chez vous' }),
    ).toBeTruthy()
  })

  it('guide le client quand le besoin est inconnu', async () => {
    const user = userEvent.setup()
    openPage('/')
    await user.type(screen.getByLabelText('Votre besoin'), 'bonjour{Enter}')
    expect(screen.getByText(/Métier non reconnu/)).toBeTruthy()
  })
})
