# Toufik Saghir — Site vitrine

Site vitrine français pour Toufik Saghir, impression & communication visuelle. Identité « Dark Print Studio » : surfaces charbon, typographie à fort contraste, accents d’impression et compositions graphiques sobres.

Construit avec Astro, TypeScript strict, CSS léger et polices auto-hébergées. Aucun framework client, aucun serveur, aucune base de données, aucun cookie et aucun outil d’analyse.

## Stack

- Astro 7.x, sortie statique
- TypeScript strict
- `@astrojs/sitemap`
- Three.js pour la scène 3D décorative du hero, chargée à la demande
- Space Grotesk pour les titres, la navigation, les libellés et les boutons
- DM Sans pour le corps de texte et les formulaires
- Fontsource pour les fichiers de police locaux
- Sharp pour régénérer l’image Open Graph et l’icône Apple

## Prérequis

- Node.js >= 22.23.4
- npm

## Installation et aperçu local

```bash
npm install
copy .env.example .env
npm run dev
```

Sur macOS ou Linux, utilisez `cp .env.example .env` à la place de `copy`.

Le site est alors disponible sur `http://localhost:4321/`.

## Configurer `SITE_URL`

Dans `.env`, remplacez le domaine fictif :

```env
SITE_URL=https://your-domain.com
```

`SITE_URL` est chargé explicitement dans `astro.config.mjs` avec `loadEnv` de Vite. Il sert aux URL canoniques, aux métadonnées Open Graph, au JSON-LD, au sitemap et à `robots.txt`. Sans valeur réelle, le site se construit avec le placeholder `https://your-domain.com`.

Le fichier `.env` est ignoré par Git. `.env.example` est versionné.

## Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Génère le site statique dans `dist/` |
| `npm run preview` | Prévisualise le build local |
| `npm run check` | Vérifie TypeScript et les templates Astro |
| `npm run og` | Régénère `public/og-image.png` et `public/apple-touch-icon.png` |

## Pages

- `/` — accueil
- `/services/` — huit prestations, quatre familles
- `/realisations/` — supports et illustrations
- `/contact/` — contact et préparation de devis
- `/404.html` — page introuvable

## Structure

```text
src/
  components/       Header, footer, logo, cartes, processus, formulaire, 3D
  data/             Faits de l’entreprise, services, processus, galerie
  layouts/          Métadonnées, polices, JSON-LD
  lib/              Message de devis, SEO et scène 3D
  pages/            Accueil, services, supports, contact, 404, robots
  styles/           Tokens et styles globaux
public/
  illustrations/    Illustrations SVG étiquetées
  logo-icon.svg
  logo-horizontal.svg
  favicon.svg
  og-image.png
  apple-touch-icon.png
scripts/
  generate-og.mjs   Image Open Graph et icône Apple
```

## Scène 3D du hero

La composition du hero est une scène Three.js légère construite uniquement avec des formes simples et des textures générées localement dans un canvas : piles d’affiches, carte imprimée, panneau d’enseigne et rouleau de vinyle.

- Le module `src/lib/heroScene.ts` est importé dynamiquement après le chargement de la page, lorsque le navigateur est inactif. Le texte, les boutons et le contenu principal ne dépendent pas de Three.js.
- Aucun modèle 3D externe, asset distant, chargeur ou texture distante n’est utilisé.
- Si WebGL est indisponible ou si le module échoue, l’épreuve imprimée statique de `PrintProof.astro` reste affichée.
- `prefers-reduced-motion` rend une scène statique, sans boucle d’animation ni réaction au pointeur.
- Sur mobile, la scène réduit le nombre de feuilles, les segments du rouleau, la résolution de rendu et les ombres. L’animation est mise en pause quand le hero n’est plus visible ou quand l’onglet est masqué.
- La scène est purement décorative (`aria-hidden`) ; toutes les informations importantes restent dans le HTML.

Les autres détails de profondeur sont volontairement légers et en CSS :

- `SignMockup.astro` pour l’enseigne en volume de la page Services ;
- `LayerStack.astro` pour la pile de supports de la galerie ;
- `PrintSwatches.astro` pour les transitions en forme de feuilles imprimées.

## Modifier le contenu

- Coordonnées et navigation : `src/data/site.ts`
- Services et catégories : `src/data/services.ts`
- Étapes du processus : `src/data/process.ts`
- Galerie : `src/data/realisations.ts`
- Textes des pages : `src/pages/*.astro`
- Formulaire : `src/components/QuoteForm.astro` et `src/lib/quote.ts`
- Logo et variantes : `src/components/Logo.astro`, `public/logo-icon.svg`, `public/logo-horizontal.svg`

Ne publiez que des informations confirmées. Le site omet volontairement l’adresse, les horaires, les prix, les témoignages, les noms de clients, les statistiques, les garanties et les promesses de délai.

## Remplacer les illustrations

La galerie utilise des illustrations SVG locales. Chaque entrée de `src/data/realisations.ts` a `isIllustration: true` et le badge « Illustration — exemple de support » est affiché.

Pour utiliser des photos réelles :

1. Déposer les images dans `public/images/realisations/` (idéalement 4:3, WebP ou JPEG).
2. Mettre à jour `image`, `width`, `height` et `alt` dans `src/data/realisations.ts`.
3. Passer `isIllustration` à `false` pour retirer le badge.

Ne présentez jamais une illustration ou une image générée comme un projet client réel.

## Formulaire de devis

Le formulaire est uniquement côté navigateur :

- validation du nom, du téléphone et de la description ;
- service, format/quantité et date souhaitée facultatifs ;
- préparation d’un message WhatsApp prérempli vers `+212632329141` ;
- ouverture dans un nouvel onglet, avec lien direct de secours si l’onglet est bloqué ;
- alternative e-mail via `mailto:` ;
- aucune donnée n’est stockée ni envoyée par le site ;
- aucun faux état de succès n’est affiché.

## Build et déploiement

```bash
npm run build
npm run preview
```

Le dossier `dist/` contient des fichiers statiques déployables tels quels.

Avant un build de production :

1. Renseigner le vrai `SITE_URL` dans `.env` ou dans les variables d’environnement de l’hébergeur.
2. Lancer `npm run build`.
3. Publier le contenu de `dist/`.
4. Configurer l’hébergeur pour servir `404.html` sur les chemins inconnus.

Le site utilise des URL avec slash final (`/services/`). Conservez ce comportement lors du déploiement.

## Accessibilité et SEO

- Un seul H1 par page, repères sémantiques et lien d’évitement.
- Focus clavier visible, navigation mobile accessible, respect de `prefers-reduced-motion`.
- Champs de formulaire étiquetés, erreurs reliées aux champs et validation utile.
- Métadonnées françaises uniques, URL canoniques, Open Graph, Twitter Card, JSON-LD, sitemap et `robots.txt`.
- JSON-LD limité aux faits vérifiés : nom, description, URL, téléphone, e-mail, logo et services. Aucune adresse, aucun horaire, aucune zone de service.
- Images locales, dimensions responsives et chargement différé sous la ligne de flottaison.

## Avant la mise en ligne

- [ ] Remplacer `SITE_URL=https://your-domain.com` par le domaine réel.
- [ ] Vérifier le nom, le téléphone, le WhatsApp et l’e-mail.
- [ ] Ajouter des photos de projets réels et passer `isIllustration` à `false`.
- [ ] Ajouter une adresse, des horaires ou une zone d’intervention uniquement s’ils sont confirmés.
- [ ] Vérifier le rendu sur les hébergeurs et appareils cibles.
