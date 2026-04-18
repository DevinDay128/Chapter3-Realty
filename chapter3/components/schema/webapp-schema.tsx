import { siteConfig } from '@/lib/site-config';

interface WebAppSchemaProps {
  name: string;
  description: string;
  url: string;
  applicationCategory?: string;
}

export function WebApplicationSchema({
  name,
  description,
  url,
  applicationCategory = 'FinanceApplication',
}: WebAppSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: `${siteConfig.url}${url}`,
    applicationCategory,
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@id': `${siteConfig.url}#organization` },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
