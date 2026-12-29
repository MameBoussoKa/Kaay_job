# KaayJob, front

React 19, TypeScript, Vite, Tailwind CSS, React Router.

## Démarrer

Il faut Node.js 22.22 ou plus récent.

```bash
npm install
npm run dev
```

## Commandes

| Commande         | Rôle                                         |
| ---------------- | -------------------------------------------- |
| `npm run dev`    | Lancer le site en local                      |
| `npm run check`  | Tout vérifier : format, lint, tests et build |
| `npm run format` | Mettre le code au bon format                 |

## Organisation

```
src/
  app/          adresses (paths.ts) et routes (routes.tsx)
  layouts/      structure des espaces client, artisan et admin
  components/   éléments réutilisables : ui/ et navigation/
  features/     une fonctionnalité par dossier
    needs/      reconnaît le métier à partir du besoin écrit
    home/  providers/  bookings/  auth/  artisan/  admin/
  styles/       couleurs et police du site
```

À venir : `services/` pour les appels API et `features/map/` à l'étape 2, `features/reviews/` à l'étape 4.

## Règles de code

- Une page va dans `features/<nom>/pages`, ses composants dans `features/<nom>/components`.
- Un composant utilisé par plusieurs fonctionnalités et sans lien avec le métier va dans `components/`.
- Les adresses viennent de `app/paths.ts`, les couleurs de `styles/index.css`.
- Le code est en anglais, les textes et les commentaires en français.
- `npm run check` doit passer avant chaque commit.
