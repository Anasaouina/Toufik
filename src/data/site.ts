export const business = {
  name: 'Toufik Saghir',
  tagline: 'Impression & communication visuelle',
  description:
    "Impression offset et grand format, bâche, vinyle, fabrication d'enseignes, pose de façade, habillage de voiture et conception publicitaire.",
  phone: {
    display: '069 145 9787',
    href: 'tel:+212691459787',
    e164: '+212691459787',
  },
  whatsapp: {
    display: '063 232 9141',
    international: '+212632329141',
    number: '212632329141',
    href: 'https://wa.me/212632329141',
  },
  email: {
    display: 'Taoufiksaghir1@gmail.com',
    address: 'Taoufiksaghir1@gmail.com',
    href: 'mailto:Taoufiksaghir1@gmail.com',
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: 'Accueil', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'Réalisations', href: '/realisations/' },
  { label: 'Contact & Devis', href: '/contact/' },
];
