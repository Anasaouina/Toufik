export type Service = {
  slug: string;
  name: string;
  description: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  summary: string;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'impression',
    title: 'Impression',
    summary:
      "Des supports imprimés pour vos documents, votre affichage et vos campagnes.",
    services: [
      {
        slug: 'offset',
        name: 'Impression offset',
        description:
          'Documents, flyers, affiches et supports imprimés en série.',
      },
      {
        slug: 'grand-format',
        name: 'Impression grand format',
        description:
          'Affiches, panneaux et visuels de grand format.',
      },
      {
        slug: 'bache',
        name: 'Impression bâche',
        description:
          'Supports souples pour vos bâches et affichages de grande taille.',
      },
      {
        slug: 'vinyle',
        name: 'Impression sur vinyle',
        description:
          'Impression sur vinyle adhésif pour supports, vitrines et surfaces lisses.',
      },
    ],
  },
  {
    id: 'signaletique',
    title: 'Signalétique & pose',
    summary:
      "De la fabrication à l'installation, pour rendre votre point de vente visible.",
    services: [
      {
        slug: 'enseignes',
        name: "Fabrication d'enseignes",
        description:
          'Fabrication d’enseignes pour votre point de vente.',
      },
      {
        slug: 'pose-facade',
        name: 'Pose de façade',
        description:
          'Pose et installation de vos supports et enseignes en façade.',
      },
    ],
  },
  {
    id: 'vehicules',
    title: 'Véhicules',
    summary:
      'Votre véhicule devient un support de communication qui vous suit.',
    services: [
      {
        slug: 'habillage-voiture',
        name: 'Habillage de voiture',
        description:
          'Habillage et marquage de véhicules professionnels.',
      },
    ],
  },
  {
    id: 'conception',
    title: 'Conseil & création',
    summary:
      'La conception graphique et la réalisation de vos supports publicitaires.',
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
