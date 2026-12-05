export type ProcessStep = {
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    title: 'Écoute & brief',
    description:
      'Vous décrivez le support, le format, la quantité et la date souhaitée.',
  },
  {
    title: 'Conception & validation',
    description:
      'Nous préparons le visuel et validons ensemble les détails avant production.',
  },
  {
    title: 'Production',
    description:
      'Impression et fabrication selon le support choisi.',
  },
  {
    title: 'Pose & livraison',
    description:
      'Remise des supports ou pose sur site, selon le projet.',
  },
];
