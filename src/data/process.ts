export type ProcessStep = {
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    title: 'Vous nous expliquez',
    description:
      'Support, format, quantité et idée de projet.',
  },
  {
    title: 'Nous préparons le devis',
    description: 'Nous clarifions les détails du projet.',
  },
  {
    title: 'Vous validez le visuel',
    description:
      'Nous créons ou adaptons le visuel, puis vous le confirmez.',
  },
  {
    title: 'Production et pose',
    description:
      'Impression, fabrication, livraison ou pose selon le projet.',
  },
];
