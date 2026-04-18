import { siteConfig } from '@/lib/site-config';

export function LocalBusinessSchema() {
  const { contact } = siteConfig;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': `${siteConfig.url}#localbusiness`,
    name: siteConfig.legalName,
    image: `${siteConfig.url}/og-default.jpg`,
    logo: `${siteConfig.url}/logo.png`,
    url: siteConfig.url,
    telephone: contact.phone,
    email: contact.email,
    priceRange: '$$-$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.state,
      postalCode: contact.address.zip,
      addressCountry: contact.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: contact.geo.latitude,
      longitude: contact.geo.longitude,
    },
    openingHours: contact.hours,
    areaServed: [
      { '@type': 'City', name: 'Myrtle Beach' },
      { '@type': 'City', name: 'North Myrtle Beach' },
      { '@type': 'City', name: 'Surfside Beach' },
      { '@type': 'City', name: 'Murrells Inlet' },
      { '@type': 'City', name: 'Pawleys Island' },
      { '@type': 'City', name: 'Little River' },
      { '@type': 'City', name: 'Conway' },
      { '@type': 'AdministrativeArea', name: 'Horry County' },
      { '@type': 'AdministrativeArea', name: 'Georgetown County' },
    ],
    sameAs: Object.values(siteConfig.social),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
