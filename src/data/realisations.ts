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
 * Tant que Toufik n’a pas fourni de photos de projets réels, chaque entrée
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
    category: 'Signalétique & pose',
    caption: 'Exemple de composition pour une enseigne de point de vente.',
    image: '/illustrations/enseigne-facade.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’une enseigne de façade sombre avec un espace de message et des repères d’impression.',
    isIllustration: true,
  },
  {
    slug: 'habillage-vehicule',
    title: 'Habillage de véhicule',
    category: 'Véhicules',
    caption: 'Exemple de marquage pour un véhicule professionnel.',
    image: '/illustrations/habillage-vehicule.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’un véhicule utilitaire sombre avec un marquage cyan et magenta.',
    isIllustration: true,
  },
  {
    slug: 'bache-grand-format',
    title: 'Bâche grand format',
    category: 'Impression',
    caption: 'Exemple de bâche pour un affichage de grande taille.',
    image: '/illustrations/bache-grand-format.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’une bâche grand format avec des œillets et des formes colorées.',
    isIllustration: true,
  },
  {
    slug: 'affiche-evenementielle',
    title: 'Affiche événementielle',
    category: 'Impression',
    caption: 'Exemple de composition pour une affiche imprimée.',
    image: '/illustrations/affiche-evenementielle.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’une affiche claire avec une grande composition typographique et des accents colorés.',
    isIllustration: true,
  },
  {
    slug: 'vitrine-vinyle',
    title: 'Vitrine en vinyle',
    category: 'Impression',
    caption: 'Exemple d’habillage de vitrine avec un film vinyle.',
    image: '/illustrations/vitrine-vinyle.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’une vitrine sombre habillée de motifs cyan et magenta.',
    isIllustration: true,
  },
  {
    slug: 'signaletique-point-de-vente',
    title: 'Signalétique de point de vente',
    category: 'Signalétique & pose',
    caption: 'Exemple de plaques et de repères pour un point de vente.',
    image: '/illustrations/signaletique-point-de-vente.svg',
    width: 800,
    height: 600,
    alt: 'Illustration de trois plaques de signalétique numérotées.',
    isIllustration: true,
  },
  {
    slug: 'cartes-visite-offset',
    title: 'Cartes de visite offset',
    category: 'Impression',
    caption: 'Exemple de composition pour des cartes de visite.',
    image: '/illustrations/cartes-visite-offset.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’une pile de cartes de visite claires avec un monogramme.',
    isIllustration: true,
  },
  {
    slug: 'panneau-publicitaire',
    title: 'Panneau publicitaire',
    category: 'Conception',
    caption: 'Exemple de composition pour un panneau publicitaire.',
    image: '/illustrations/panneau-publicitaire.svg',
    width: 800,
    height: 600,
    alt: 'Illustration d’un panneau publicitaire sur pieds avec une composition typographique.',
    isIllustration: true,
  },
];
