import { business } from '../data/site';
import { allServices } from '../data/services';

export function toAbsoluteUrl(pathname: string, site: URL | undefined): string {
  if (!site) {
    return pathname;
  }

  return new URL(pathname, site).href;
}

export function buildProfessionalServiceJsonLd(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Toufik Saghir — Impression & communication visuelle',
    description: business.description,
    url: siteUrl,
    image: `${siteUrl}/og-image.png`,
    logo: `${siteUrl}/logo-icon.svg`,
    telephone: business.phone.e164,
    email: business.email.address,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: business.phone.e164,
        contactType: 'customer service',
        availableLanguage: ['fr'],
      },
    ],
    makesOffer: allServices.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.name,
      },
    })),
  };
}
