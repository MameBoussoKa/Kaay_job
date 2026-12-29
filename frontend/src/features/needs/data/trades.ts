import {
  BookOpen,
  BrickWall,
  Car,
  Hammer,
  type LucideIcon,
  PaintRoller,
  Plug,
  Scissors,
  Snowflake,
  SprayCan,
  Wrench,
} from 'lucide-react'

export type Trade = {
  id: string
  name: string
  plural: string
  icon: LucideIcon
  /** Débuts de mots, sans accent, qui font reconnaître ce métier. */
  keywords: string[]
}

/** En cas d'égalité entre deux métiers, le premier de la liste est choisi. */
export const trades: Trade[] = [
  {
    id: 'plombier',
    name: 'Plombier',
    plural: 'Plombiers',
    icon: Wrench,
    keywords: [
      'plomb',
      'fuit',
      'eau',
      'robinet',
      'toilette',
      'wc',
      'evier',
      'lavabo',
      'douche',
      'tuyau',
      'canalis',
      'debouch',
    ],
  },
  {
    id: 'electricien',
    name: 'Électricien',
    plural: 'Électriciens',
    icon: Plug,
    keywords: [
      'electri',
      'courant',
      'prise',
      'ampoule',
      'lampe',
      'lumiere',
      'disjonct',
      'compteur',
    ],
  },
  {
    id: 'froid',
    name: 'Climatisation et froid',
    plural: 'Spécialistes du froid',
    icon: Snowflake,
    keywords: ['clim', 'froid', 'frigo', 'refriger', 'congel', 'ventil'],
  },
  {
    id: 'peintre',
    name: 'Peintre',
    plural: 'Peintres',
    icon: PaintRoller,
    keywords: ['peint', 'peind', 'repeind'],
  },
  {
    id: 'macon',
    name: 'Maçon',
    plural: 'Maçons',
    icon: BrickWall,
    keywords: [
      'macon',
      'mur',
      'beton',
      'ciment',
      'brique',
      'dalle',
      'carrel',
      'fissur',
      'constru',
    ],
  },
  {
    id: 'menuisier',
    name: 'Menuisier',
    plural: 'Menuisiers',
    icon: Hammer,
    keywords: [
      'menuis',
      'bois',
      'porte',
      'fenetre',
      'meuble',
      'armoire',
      'placard',
      'table',
      'chaise',
      'lit',
      'serrure',
    ],
  },
  {
    id: 'mecanicien',
    name: 'Mécanicien',
    plural: 'Mécaniciens',
    icon: Car,
    keywords: [
      'mecan',
      'voiture',
      'moto',
      'scooter',
      'frein',
      'pneu',
      'batterie',
      'vidange',
    ],
  },
  {
    id: 'couturier',
    name: 'Couturier',
    plural: 'Couturiers',
    icon: Scissors,
    keywords: [
      'coutur',
      'coudre',
      'tailleur',
      'robe',
      'boubou',
      'tissu',
      'ourlet',
      'retouch',
      'pantalon',
    ],
  },
  {
    id: 'menage',
    name: 'Ménage',
    plural: 'Aides ménagères',
    icon: SprayCan,
    keywords: ['menage', 'nettoy', 'lessive', 'linge', 'repass'],
  },
  {
    id: 'cours',
    name: 'Cours particuliers',
    plural: 'Professeurs particuliers',
    icon: BookOpen,
    keywords: ['cours', 'prof', 'math', 'anglais', 'francais', 'bac', 'bfem', 'devoir'],
  },
]

export function findTradeById(id: string | null) {
  return trades.find((trade) => trade.id === id)
}
