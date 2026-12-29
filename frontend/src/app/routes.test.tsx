import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import type { Role } from '@/features/auth/types'
import { isoDay } from '@/lib/dates'
import { demoUsers } from '@/services/mocks/accounts'
import { routes } from './routes'

function openPage(path: string) {
  render(
    <RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />,
  )
}

function connectAs(role: Role) {
  const user = demoUsers.find((demoUser) => demoUser.role === role)
  localStorage.setItem('kaayjob.session', JSON.stringify(user))
}

function pageTitle(name: string) {
  return screen.findByRole('heading', { level: 1, name })
}

beforeAll(() => {
  vi.stubGlobal('scrollTo', vi.fn())
  // Écran de téléphone : la liste s'affiche sans la carte.
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
})
afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe('navigation', () => {
  it.each([
    ['/', 'De quoi avez-vous besoin ?'],
    ['/recherche', 'Quel artisan cherchez-vous ?'],
    ['/recherche?metier=plombier', 'Plombiers près de chez vous'],
    ['/recherche?metier=inconnu', 'Quel artisan cherchez-vous ?'],
    ['/artisans/1', 'Moussa Diop'],
    ['/artisans/999', 'Artisan introuvable'],
    ['/connexion', 'Connexion'],
    ['/inscription', 'Créer un compte'],
    ['/nimporte-quoi', "Cette page n'existe pas"],
  ])('%s affiche « %s »', async (path, title) => {
    openPage(path)
    expect((await screen.findByRole('heading', { level: 1 })).textContent).toBe(title)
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

  it('classe les artisans selon le quartier et ouvre un profil', async () => {
    const user = userEvent.setup()
    openPage('/recherche?metier=plombier')
    await user.selectOptions(await screen.findByLabelText('Où êtes-vous ?'), 'Pikine')
    const cards = screen.getAllByRole('heading', { level: 2 })
    expect(cards[0]?.textContent).toBe('Ousmane Ba')
    await user.click(cards[0]!)
    expect(await screen.findByRole('heading', { name: 'Avis des clients' })).toBeTruthy()
  })

  it('propose le quartier quand la position est indisponible', async () => {
    const user = userEvent.setup()
    openPage('/recherche?metier=plombier')
    await user.click(await screen.findByRole('button', { name: 'Utiliser ma position' }))
    expect(screen.getByText(/Choisissez votre quartier/)).toBeTruthy()
  })
})

describe('accès selon le rôle', () => {
  it.each<[Role, string, string]>([
    ['client', '/reservations', 'Mes réservations'],
    ['client', '/compte', 'Mon compte'],
    ['artisan', '/artisan', 'Demandes des clients'],
    ['artisan', '/artisan/profil', 'Mon profil'],
    ['admin', '/admin', "Vue d'ensemble"],
    ['admin', '/admin/verifications', 'Profils à vérifier'],
    ['client', '/admin', "Vous n'avez pas accès à cette page"],
    ['client', '/artisan', "Vous n'avez pas accès à cette page"],
    ['artisan', '/admin', "Vous n'avez pas accès à cette page"],
    ['artisan', '/connexion', 'Demandes des clients'],
  ])('%s sur %s voit « %s »', async (role, path, title) => {
    connectAs(role)
    openPage(path)
    expect(await pageTitle(title)).toBeTruthy()
  })

  it.each(['/reservations', '/compte', '/artisan', '/admin'])(
    '%s demande de se connecter',
    async (path) => {
      openPage(path)
      expect(await pageTitle('Connexion')).toBeTruthy()
    },
  )
})

describe('connexion et inscription', () => {
  it('ramène à la page demandée après la connexion', async () => {
    const user = userEvent.setup()
    openPage('/reservations')
    await user.type(await screen.findByLabelText('Numéro de téléphone'), '77 000 00 01')
    await user.type(screen.getByLabelText('Mot de passe'), 'faux')
    await user.click(screen.getByRole('button', { name: 'Se connecter' }))
    expect((await screen.findByRole('alert')).textContent).toMatch(/incorrect/)

    await user.clear(screen.getByLabelText('Mot de passe'))
    await user.type(screen.getByLabelText('Mot de passe'), 'kaayjob2026')
    await user.click(screen.getByRole('button', { name: 'Se connecter' }))
    expect(await pageTitle('Mes réservations')).toBeTruthy()
  })

  it("n'envoie jamais vers un autre site", async () => {
    connectAs('client')
    openPage('/connexion?suite=//exemple.com')
    expect(await pageTitle('De quoi avez-vous besoin ?')).toBeTruthy()
  })

  it('inscrit un artisan, puis le déconnecte', async () => {
    const user = userEvent.setup()
    openPage('/inscription?role=artisan')
    await user.click(await screen.findByRole('button', { name: 'Créer mon compte' }))
    expect(screen.getByText('Choisissez votre métier.')).toBeTruthy()
    expect(document.activeElement).toBe(screen.getByLabelText('Nom complet'))

    await user.type(screen.getByLabelText('Nom complet'), 'Fatou Sarr')
    await user.type(screen.getByLabelText('Numéro de téléphone'), '+221 78 555 44 33')
    await user.selectOptions(screen.getByLabelText('Métier'), 'Couturier')
    await user.selectOptions(screen.getByLabelText('Quartier'), 'Yoff')
    await user.type(screen.getByLabelText('Mot de passe'), 'motdepasse')
    await user.click(screen.getByRole('button', { name: 'Créer mon compte' }))
    expect(await pageTitle('Demandes des clients')).toBeTruthy()
    expect(JSON.stringify({ ...localStorage })).not.toContain('motdepasse')

    await user.click(screen.getByRole('button', { name: 'Se déconnecter' }))
    expect(await pageTitle('De quoi avez-vous besoin ?')).toBeTruthy()
    expect(localStorage.getItem('kaayjob.session')).toBeNull()
  })
})

describe('réservations et avis', () => {
  it('envoie une demande, puis permet de l’annuler', async () => {
    const user = userEvent.setup()
    connectAs('client')
    openPage('/artisans/2')
    await user.click(await screen.findByRole('link', { name: 'Réserver' }))
    await user.click(await screen.findByRole('button', { name: 'Envoyer ma demande' }))
    expect(screen.getByText('Choisissez une date.')).toBeTruthy()

    await user.selectOptions(
      screen.getByLabelText('De quoi avez-vous besoin ?'),
      'Réparer une fuite',
    )
    fireEvent.change(screen.getByLabelText('Quel jour ?'), {
      target: { value: isoDay(-1) },
    })
    await user.click(screen.getByLabelText('Matin'))
    await user.type(screen.getByLabelText('Où ?'), 'Liberté 6')
    await user.click(screen.getByRole('button', { name: 'Envoyer ma demande' }))
    expect(screen.getByText(/une date à venir/)).toBeTruthy()

    fireEvent.change(screen.getByLabelText('Quel jour ?'), {
      target: { value: isoDay(1) },
    })
    await user.click(screen.getByRole('button', { name: 'Envoyer ma demande' }))
    expect(await screen.findByText('Demande envoyée à Ibrahima Fall.')).toBeTruthy()

    const card = within(screen.getByText('En attente de réponse').closest('article')!)
    await user.click(card.getByRole('button', { name: 'Annuler' }))
    await user.click(card.getByRole('button', { name: 'Oui, annuler' }))
    expect(await screen.findByText('Annulée')).toBeTruthy()
  })

  it('publie un avis sur le profil de l’artisan', async () => {
    const user = userEvent.setup()
    connectAs('client')
    openPage('/reservations')
    const buttons = await screen.findAllByRole('button', { name: 'Donner mon avis' })
    expect(buttons).toHaveLength(1)
    await user.click(buttons[0]!)
    await user.click(screen.getByRole('button', { name: 'Publier mon avis' }))
    expect(screen.getByText('Choisissez une note.')).toBeTruthy()

    await user.click(screen.getByLabelText(/^4 sur 5/))
    await user.type(screen.getByLabelText(/Votre commentaire/), 'Fuite réparée vite.')
    await user.click(screen.getByRole('button', { name: 'Publier mon avis' }))
    expect(await screen.findByText(/Vous avez donné 4 sur 5/)).toBeTruthy()

    await user.click(screen.getByRole('link', { name: 'Moussa Diop' }))
    expect(await screen.findByText('Fuite réparée vite.')).toBeTruthy()
    expect(screen.getByText('(5 avis)')).toBeTruthy()
  })
})
