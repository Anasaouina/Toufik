import { business } from '../data/site';

export type QuoteInput = {
  name: string;
  phone: string;
  service: string;
  format: string;
  date: string;
  description: string;
};

/**
 * Construit le texte du message de devis. Le site ne stocke rien : ce texte
 * est uniquement prérempli dans WhatsApp ou dans le client e-mail du visiteur.
 */
export function buildQuoteMessage(input: QuoteInput): string {
  const lines = [
    `Bonjour ${business.name},`,
    '',
    'Je souhaite un devis.',
    '',
    `Nom : ${input.name.trim()}`,
    `Téléphone : ${input.phone.trim()}`,
  ];

  if (input.service.trim()) {
    lines.push(`Service : ${input.service.trim()}`);
  }
  if (input.format.trim()) {
    lines.push(`Format / quantité : ${input.format.trim()}`);
  }
  if (input.date.trim()) {
    lines.push(`Date souhaitée : ${input.date.trim()}`);
  }

  lines.push('', 'Projet :', input.description.trim(), '', 'Merci.');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(message: string, service?: string): string {
  const subject = service
    ? `Demande de devis — ${service}`
    : 'Demande de devis';

  return `mailto:${business.email.address}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(message)}`;
}
