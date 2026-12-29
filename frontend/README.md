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

## Comptes d'essai

Mot de passe : `kaayjob2026`

| Rôle    | Téléphone    |
| ------- | ------------ |
| Client  | 77 000 00 01 |
| Artisan | 77 000 00 02 |
| Admin   | 77 000 00 03 |

La connexion est simulée dans `services/auth.ts`. Un compte créé disparaît au rechargement de la page. Le backend devra vérifier les rôles lui-même : ceux du front ne protègent pas les données.

## Organisation

```
src/
  app/          adresses (paths.ts) et routes (routes.tsx)
  layouts/      structure des espaces client, artisan et admin
  components/   éléments réutilisables : ui/, navigation/ et illustrations/
  features/     une fonctionnalité par dossier
    needs/      reconnaît le métier à partir du besoin écrit
    providers/  recherche, liste et profil des artisans
    location/   quartier ou position du client, distances
    map/        carte Leaflet et OpenStreetMap
    reviews/    affichage des notes et des avis
    auth/       connexion, inscription et accès selon le rôle
    bookings/   demande et suivi des réservations
    home/  artisan/  admin/
  services/     accès aux données, simulées dans mocks/ en attendant l'API
  lib/          fonctions partagées, par exemple les dates
  hooks/        hooks partagés
  styles/       couleurs et police du site
```

## Règles de code

- Une page va dans `features/<nom>/pages`, ses composants dans `features/<nom>/components`.
- Un composant utilisé par plusieurs fonctionnalités et sans lien avec le métier va dans `components/`.
- Un écran lit ses données avec `services/`, jamais directement dans `mocks/`.
- Les adresses viennent de `app/paths.ts`, les couleurs de `styles/index.css`.
- Le code est en anglais, les textes et les commentaires en français.
- `npm run check` doit passer avant chaque commit.
