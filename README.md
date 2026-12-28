# Portfolio d'Alexis Germain

Le code de [alexis-germain.fr](https://alexis-germain.fr) : une page en français et en anglais, avec un fond 3D.
Next.js 15, React 19, Tailwind CSS 4, Three.js. Hébergement chez Netlify.

## Installer

Il faut Node 24 (voir `.nvmrc`).

```bash
npm ci
```

## Lancer

```bash
npm run dev -- -H 127.0.0.1
```

Le site répond sur <http://localhost:3000>. Sans `-H 127.0.0.1`, il est aussi visible sur le réseau local.

Les textes sont dans `locales/fr.json` et `locales/en.json`. Une clé ajoutée dans l'un doit l'être dans l'autre.

## Tester

```bash
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm test
```

`npm test` lance trois tests Playwright sur le site construit par `npm run build`, port 3410 :

- l'accueil en français et en anglais ;
- le contact : lien vers l'adresse e-mail, copie de l'adresse, échec de copie annoncé ;
- l'affichage quand le navigateur bloque son stockage.

Pour utiliser un Chromium déjà présent, donner son chemin dans la variable `CHROMIUM_PATH`.
GitHub Actions lance ces mêmes contrôles sur chaque demande de fusion et sur `main`.

## Déployer

Netlify construit le site avec les réglages de `netlify.toml` : une version de test par demande de fusion, la version en ligne depuis `main`.

Les en-têtes de protection sont dans `next.config.ts` pour les pages et dans `netlify.toml` pour les fichiers statiques. Garder les mêmes valeurs dans les deux.

## Revenir en arrière

1. Dans Netlify, ouvrir **Deploys**, choisir le dernier déploiement sain, puis **Publish deploy**. L'ancienne version revient en ligne aussitôt.
2. Annuler le changement dans Git avec `git revert <commit>`, par une demande de fusion. Sans cela, le prochain envoi sur `main` remet la version en panne en ligne.
