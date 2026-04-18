interface PlaceSchemaProps {
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  containedInPlace?: string;
}

export function PlaceSchema({
  name,
  description,
  latitude,
  longitude,
  containedInPlace = 'Horry County, SC',
}: PlaceSchemaProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name,
    description,
    geo: { '@type': 'GeoCoordinates', latitude, longitude },
    containedInPlace: { '@type': 'AdministrativeArea', name: containedInPlace },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
