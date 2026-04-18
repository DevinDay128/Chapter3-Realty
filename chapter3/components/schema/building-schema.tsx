interface BuildingSchemaProps {
  name: string;
  description: string;
  slug: string;
  address: { street?: string; city: string; state: string; zip?: string };
  latitude?: number;
  longitude?: number;
  image?: string;
}

export function BuildingSchema({
  name,
  description,
  slug,
  address,
  latitude,
  longitude,
  image,
}: BuildingSchemaProps) {
  const schema: any = {
    '@context': 'https://schema.org',
    '@type': ['Residence', 'Place'],
    name,
    description,
    address: {
      '@type': 'PostalAddress',
      ...(address.street && { streetAddress: address.street }),
      addressLocality: address.city,
      addressRegion: address.state,
      ...(address.zip && { postalCode: address.zip }),
      addressCountry: 'US',
    },
    url: `/invest/buildings/${slug}`,
  };
  if (latitude && longitude) {
    schema.geo = { '@type': 'GeoCoordinates', latitude, longitude };
  }
  if (image) schema.image = image;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
