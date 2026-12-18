# FrontAngular — application bureau

Application Angular (installable en PWA) utilisée au bureau : secrétaires, experts, responsables.

## Organisation

```
src/app/
  app.ts, app.config.ts, app.routes.ts   démarrage, fournisseurs, routes
  core/                                  partagé par toutes les fonctions
    config/                              adresses de l'API et de Keycloak
    auth/                                utilisateur connecté, rôles, gardes de routes
    office/                              bureau choisi (une base par bureau)
    layout/                              mise en page (barre du haut, menu)
  features/<fonction>/
    application/                         état et logique (à venir)
    presentation/                        pages et composants
    data/                                accès API (à venir, client généré)
```

## Routes

| Adresse           | Accès                              |
| ----------------- | ---------------------------------- |
| `/connexion`      | non connecté                       |
| `/bureau`         | connecté                           |
| `/dossiers`       | connecté, bureau choisi            |
| `/administration` | rôles MANAGER ou ADMIN             |

La connexion est provisoire : elle sera remplacée par Keycloak (ticket P1-05).

## Commandes

Node 24 LTS requis.

```bash
npm ci
npm start              # http://localhost:4200
npm run lint
npm run format:check   # npm run format pour corriger
npm test -- --watch=false
npm run build
```

Ouvrir ce dossier seul dans VS Code (extension Angular Language Service).
