export type ServiceAccent = 'cyan' | 'magenta' | 'yellow';

export type Service = {
  slug: string;
  name: string;
  description: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  summary: string;
  accent: ServiceAccent;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'impression',
    title: 'Impression',
    summary:
      'Offset, grand format, bâche et vinyle pour vos documents, vos affichages et vos supports de communication.',
    accent: 'cyan',
    services: [
      {
        slug: 'offset',
        name: 'Impression offset',
        description:
          'Pour vos documents, affiches et supports imprimés en série.',
      },
      {
        slug: 'grand-format',
        name: 'Impression grand format',
        description:
          'Pour vos affiches, panneaux et visuels de grand format.',
      },
      {
        slug: 'bache',
        name: 'Impression bâche',
        description: 'Pour vos supports souples de grande taille.',
      },
      {
        slug: 'vinyle',
        name: 'Impression sur vinyle',
        description: 'Pour vos supports adhésifs et vos vitrines.',
      },
    ],
  },
  {
    id: 'signaletique',
    title: 'Signalétique & pose',
    summary:
      'Fabrication et pose de vos enseignes et supports de façade pour votre point de vente.',
    accent: 'magenta',
    services: [
      {
        slug: 'enseignes',
        name: 'Fabrication d’enseignes',
        description:
          'Fabrication d’une enseigne pour votre point de vente.',
      },
      {
        slug: 'pose-facade',
        name: 'Pose de façade',
        description:
          'Pose et installation de vos enseignes et supports en façade.',
      },
    ],
  },
  {
    id: 'vehicules',
    title: 'Véhicules',
    summary:
      'Un support de communication qui vous suit sur la route.',
    accent: 'yellow',
    services: [
      {
        slug: 'habillage-voiture',
        name: 'Habillage de voiture',
        description: 'Marquage et habillage de véhicules professionnels.',
      },
    ],
  },
  {
    id: 'conception',
    title: 'Conception',
    summary:
      'La conception graphique et la réalisation de vos supports publicitaires.',
    accent: 'cyan',
    services: [
      {
        slug: 'conception-realisation',
        name: 'Conception et réalisation publicitaire',
        description:
          'Conception graphique et réalisation de vos supports publicitaires.',
      },
    ],
  },
];

export const allServices: Service[] = serviceCategories.flatMap(
  (category) => category.services,
);

export const serviceBySlug: Map<string, Service> = new Map(
  allServices.map((service) => [service.slug, service]),
);
