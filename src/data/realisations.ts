export type Realisation = {
  slug: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  isIllustration: boolean;
};

/**
 * Entrées de la galerie.
 *
 * Tant que Toufik n'a pas fourni de photos de projets réels, chaque entrée
 * pointe vers une illustration locale et `isIllustration` vaut `true`.
 * Pour remplacer une illustration par une photo réelle :
 *   1. déposer la photo dans public/images/realisations/ ;
 *   2. mettre à jour `image`, `width`, `height` et `alt` ;
 *   3. passer `isIllustration` à `false`.
 */
export const realisations: Realisation[] = [
  {
    slug: 'enseigne-facade',
    title: 'Enseigne de façade',
    category: 'Signalétique',
    caption: 'Exemple de composition pour une enseigne de point de vente.',
    image: '/illustrations/enseigne-facade.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’une enseigne de façade sombre avec un nom de commerce.',
    isIllustration: true,
  },
  {
    slug: 'habillage-vehicule',
    title: 'Habillage de véhicule',
    category: 'Véhicules',
    caption: 'Illustration d’un marquage de véhicule professionnel.',
    image: '/illustrations/habillage-vehicule.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’un véhicule utilitaire blanc avec un marquage coloré sur le côté.',
    isIllustration: true,
  },
  {
    slug: 'bache-grand-format',
    title: 'Bâche grand format',
    category: 'Impression grand format',
    caption: 'Exemple de bâche avec œillets et composition graphique.',
    image: '/illustrations/bache-grand-format.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’une bâche grand format avec des formes cyan et magenta.',
    isIllustration: true,
  },
  {
    slug: 'affiche-evenementielle',
    title: 'Affiche événementielle',
    category: 'Impression',
    caption: 'Illustration d’une affiche imprimée en grand format.',
    image: '/illustrations/affiche-evenementielle.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’une affiche encadrée avec une grande lettre et des bandes de couleur.',
    isIllustration: true,
  },
  {
    slug: 'vitrine-vinyle',
    title: 'Vitrine en vinyle',
    category: 'Impression sur vinyle',
    caption: 'Exemple d’habillage de vitrine avec un film adhésif.',
    image: '/illustrations/vitrine-vinyle.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’une vitrine de commerce habillée de motifs en vinyle.',
    isIllustration: true,
  },
  {
    slug: 'signaletique-point-de-vente',
    title: 'Signalétique de point de vente',
    category: 'Signalétique',
    caption: 'Illustration de plaques et de repères pour un point de vente.',
    image: '/illustrations/signaletique-point-de-vente.svg',
    width: 800,
    height: 600,
    alt: 'Illustration de trois plaques de signalétique numérotées.',
    isIllustration: true,
  },
  {
    slug: 'cartes-visite-offset',
    title: 'Cartes de visite offset',
    category: 'Impression offset',
    caption: 'Exemple de composition pour des cartes de visite imprimées.',
    image: '/illustrations/cartes-visite-offset.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’une pile de cartes de visite avec un monogramme.',
    isIllustration: true,
  },
  {
    slug: 'panneau-publicitaire',
    title: 'Panneau publicitaire',
    category: 'Conception & réalisation',
    caption: 'Illustration d’un panneau publicitaire grand format.',
    image: '/illustrations/panneau-publicitaire.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’un panneau publicitaire sur pieds avec une composition colorée.',
    isIllustration: true,
  },
];
