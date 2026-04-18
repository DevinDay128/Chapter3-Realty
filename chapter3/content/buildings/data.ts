export interface Building {
  slug: string;
  name: string;
  submarket: string; // submarket slug
  submarketName: string;
  address: { street: string; city: string; state: string; zip: string };
  geo?: { lat: number; lng: number };
  yearBuilt?: number;
  unitCount?: number;
  strProgram: 'on-site' | 'owner-managed' | 'restricted' | 'hybrid' | 'unknown';
  oceanfront: boolean;
  summary: string;
  stats: { label: string; value: string }[];
  pros: string[];
  cons: string[];
  typicalUnit: string;
  hoaNotes: string;
}

export const buildings: Building[] = [
  {
    slug: 'bay-watch-resort',
    name: 'Bay Watch Resort',
    submarket: 'north-myrtle-beach',
    submarketName: 'North Myrtle Beach',
    address: { street: '2701 S Ocean Blvd', city: 'North Myrtle Beach', state: 'SC', zip: '29582' },
    yearBuilt: 1998,
    strProgram: 'on-site',
    oceanfront: true,
    summary:
      'Bay Watch Resort is a three-tower oceanfront condo-hotel in North Myrtle Beach with an active on-site rental program. Strong family-vacation bookings profile, solid amenity package, and an established HOA.',
    stats: [
      { label: 'Average annual gross', value: 'TBD' },
      { label: 'Typical occupancy', value: 'TBD' },
      { label: 'Typical HOA dues', value: 'TBD' },
      { label: 'STR permitted', value: 'Yes — on-site program' },
    ],
    pros: [
      'Established on-site rental program simplifies operations for out-of-state owners.',
      'Multiple pools and lazy river drive strong family-renter repeat bookings.',
      'Oceanfront positioning with direct beach access.',
    ],
    cons: [
      'HOA dues are on the higher end of the North Myrtle Beach comp set.',
      'Rental program management fees reduce net yield vs owner-managed STR.',
      'Unit-level revenue variance depends heavily on floor and view.',
    ],
    typicalUnit: '1BR/1BA or 2BR/2BA oceanfront condo-hotel units, 600–1,100 sqft.',
    hoaNotes: 'Verify current dues, reserve study, and any pending special assessments before offer.',
  },
  // Add more buildings here — this scaffold supports 80+
];

export function getBuilding(slug: string) {
  return buildings.find((b) => b.slug === slug);
}
