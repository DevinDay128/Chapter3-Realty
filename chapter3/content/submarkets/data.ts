export interface Submarket {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  geo: { lat: number; lng: number };
  stats: { label: string; value: string }[];
  thesis: string[];
  strStatus: string;
  typicalInvestor: string;
  priceRange: string;
  relatedBuildings?: string[]; // building slugs
}

export const submarkets: Submarket[] = [
  {
    slug: 'myrtle-beach',
    name: 'Myrtle Beach',
    tagline: 'The core market — oceanfront density and the strongest STR velocity.',
    description:
      'The city of Myrtle Beach contains the highest concentration of rentable oceanfront units on the Grand Strand. Ocean Boulevard, the Boardwalk corridor, and Kings Highway inventory trade actively year-round with predictable STR revenue patterns.',
    geo: { lat: 33.6891, lng: -78.8867 },
    stats: [
      { label: 'Median list price', value: 'TBD' },
      { label: 'Typical STR occupancy', value: 'TBD' },
      { label: 'Median nightly rate', value: 'TBD' },
      { label: 'STR regulation', value: 'Permitted by zone' },
    ],
    thesis: [
      'Oceanfront studios and 1BRs with established rental programs offer the lowest friction entry to Myrtle Beach STR investing.',
      'Building-level rental program history matters more than unit-level finish — the right building does 40% more revenue than the wrong one.',
      'Watch City of Myrtle Beach zoning overlays carefully — not every address is STR-eligible.',
    ],
    strStatus: 'Permitted in designated zones; permit required; primary STR corridor for the Grand Strand.',
    typicalInvestor: 'First-time STR investor, cash-flow focused, $150K-$500K budget.',
    priceRange: '$150,000 – $1,500,000+',
  },
  {
    slug: 'north-myrtle-beach',
    name: 'North Myrtle Beach',
    tagline: 'Family-oriented STR submarket with higher ADR and tighter regulation.',
    description:
      'North Myrtle Beach draws a more family-oriented vacation renter, which translates to longer stays, higher per-booking revenue, and lower turnover cost. Cherry Grove, Ocean Drive, Crescent Beach, and Windy Hill each have distinct rental dynamics.',
    geo: { lat: 33.8162, lng: -78.6800 },
    stats: [
      { label: 'Median list price', value: 'TBD' },
      { label: 'Typical STR occupancy', value: 'TBD' },
      { label: 'Median nightly rate', value: 'TBD' },
      { label: 'STR regulation', value: 'Permit + overlay required' },
    ],
    thesis: [
      'ADR premium over Myrtle Beach proper often offsets the higher acquisition cost.',
      'Cherry Grove channel-front and oceanfront SFRs have strongest long-term appreciation.',
      'Verify short-term rental overlay district status on every address — not universal.',
    ],
    strStatus: 'Permitted in specified overlay districts; permit required; minimum rental period rules apply.',
    typicalInvestor: 'Family-budget STR investor, appreciation + cash flow dual mandate.',
    priceRange: '$300,000 – $2,500,000+',
  },
  {
    slug: 'surfside-beach',
    name: 'Surfside Beach',
    tagline: 'The "Family Beach" — lower nightly rates, higher occupancy, predictable returns.',
    description:
      'Surfside Beach brands itself as "The Family Beach" and delivers on it — a walkable pier district, smaller inventory, and a bookings profile skewed heavily to family groups. Lower ADR is offset by consistently higher occupancy.',
    geo: { lat: 33.6079, lng: -78.9709 },
    stats: [
      { label: 'Median list price', value: 'TBD' },
      { label: 'Typical STR occupancy', value: 'TBD' },
      { label: 'Median nightly rate', value: 'TBD' },
      { label: 'STR regulation', value: 'Permit required' },
    ],
    thesis: [
      'Occupancy consistency makes Surfside attractive for break-even-sensitive investors.',
      'Smaller inventory means less comp noise — pricing and rent are easier to establish.',
      'Oceanfront SFRs rare and command premium pricing.',
    ],
    strStatus: 'Permitted with town-issued permit; minimum rental period requirements apply.',
    typicalInvestor: 'Risk-averse cash-flow investor, second-home hybrid.',
    priceRange: '$250,000 – $1,500,000',
  },
  {
    slug: 'garden-city',
    name: 'Garden City',
    tagline: 'Pier-adjacent STR corridor with strong shoulder-season bookings.',
    description:
      'Garden City runs from the south end of Surfside down to the Murrells Inlet line. Pier District oceanfront is the prime STR corridor; inland inventory trades as second homes or LTRs.',
    geo: { lat: 33.5824, lng: -78.9925 },
    stats: [
      { label: 'Median list price', value: 'TBD' },
      { label: 'Typical STR occupancy', value: 'TBD' },
      { label: 'Median nightly rate', value: 'TBD' },
      { label: 'STR regulation', value: 'Varies by jurisdiction' },
    ],
    thesis: [
      'Pier District oceanfront carries Myrtle Beach-level revenue with a quieter neighborhood premium.',
      'Shoulder season (April, October) performs better than pure beach-season markets.',
    ],
    strStatus: 'Regulation depends on specific jurisdiction (Horry County vs Georgetown County portions); verify address-by-address.',
    typicalInvestor: 'Second-home STR hybrid, mid-budget cash flow investor.',
    priceRange: '$225,000 – $1,200,000',
  },
  {
    slug: 'murrells-inlet',
    name: 'Murrells Inlet',
    tagline: 'Marshwalk proximity, LTR strength, growing mid-term rental demand.',
    description:
      'Murrells Inlet blends a marshfront dining district (the Marshwalk) with inland SFR neighborhoods. STR inventory is limited; the real investor play here is long-term and mid-term rentals.',
    geo: { lat: 33.5518, lng: -79.0348 },
    stats: [
      { label: 'Median list price', value: 'TBD' },
      { label: 'Typical LTR rent', value: 'TBD' },
      { label: 'MTR demand', value: 'Growing' },
      { label: 'STR regulation', value: 'Restricted outside designated zones' },
    ],
    thesis: [
      'LTR cash flow is the cleaner play — STR is constrained in most neighborhoods.',
      'Mid-term rentals (traveling nurses, relocation, military) fill a real gap here.',
      'Marshfront properties command pricing premium but face insurance complications.',
    ],
    strStatus: 'Restricted in most residential zones; verify zoning before assuming STR eligibility.',
    typicalInvestor: 'Long-term rental investor, MTR operator, primary-home buyer.',
    priceRange: '$200,000 – $1,000,000+',
  },
  {
    slug: 'pawleys-island',
    name: 'Pawleys Island',
    tagline: 'Luxury STRs, historic rentals, slower-paced and higher-AUM clientele.',
    description:
      'Pawleys Island is the Grand Strand\'s luxury STR submarket. Historic creek-side cottages, oceanfront estates, and gated Litchfield inventory attract a higher-spending renter with longer average stays.',
    geo: { lat: 33.4401, lng: -79.1220 },
    stats: [
      { label: 'Median list price', value: 'TBD' },
      { label: 'Typical STR occupancy', value: 'TBD' },
      { label: 'Median nightly rate', value: 'TBD' },
      { label: 'STR regulation', value: 'Permitted; historic rules apply' },
    ],
    thesis: [
      'ADR premium is significant — strong ROI despite higher acquisition.',
      'Weekly rental culture is well-established; less operational complexity than nightly turnover.',
      'Longer ownership horizons — appreciation play more than pure cash flow.',
    ],
    strStatus: 'Permitted; some historic district overlays apply.',
    typicalInvestor: 'Higher-net-worth investor, lifestyle + investment dual mandate.',
    priceRange: '$450,000 – $5,000,000+',
  },
  {
    slug: 'little-river',
    name: 'Little River',
    tagline: 'Emerging value market — NC border, workforce LTR demand, lower entry prices.',
    description:
      'Little River sits at the NC/SC border and has been the Grand Strand\'s value story for the last 5 years. Workforce LTR demand is strong, and STR opportunity exists along the Intracoastal and Cherry Grove marshfront.',
    geo: { lat: 33.8793, lng: -78.6386 },
    stats: [
      { label: 'Median list price', value: 'TBD' },
      { label: 'Typical LTR rent', value: 'TBD' },
      { label: 'Appreciation trend', value: 'Above-market' },
      { label: 'STR regulation', value: 'County dependent' },
    ],
    thesis: [
      'Cash flow LTR purchases available well under $300K.',
      'Marshfront and ICW inventory has STR potential with higher variance.',
      'Workforce migration from NC drives sustained rental demand.',
    ],
    strStatus: 'Horry County unincorporated rules apply; check specific address zoning and any HOA restrictions.',
    typicalInvestor: 'Entry-level LTR investor, BRRRR operator, portfolio scaler.',
    priceRange: '$150,000 – $800,000',
  },
  {
    slug: 'conway',
    name: 'Conway',
    tagline: 'CCU student housing, LTR cash flow, the lowest entry prices on the Grand Strand.',
    description:
      'Conway is the Grand Strand\'s working-class market and home to Coastal Carolina University. The investor playbook is clean: long-term rentals with strong student-adjacent demand, manufactured home LTRs, and BRRRR-suitable SFR inventory.',
    geo: { lat: 33.8360, lng: -79.0478 },
    stats: [
      { label: 'Median list price', value: 'TBD' },
      { label: 'Typical LTR rent', value: 'TBD' },
      { label: 'Student population (CCU)', value: '~11,000' },
      { label: 'STR regulation', value: 'Restrictive' },
    ],
    thesis: [
      'Rent-by-the-room student rentals can outperform traditional LTRs — coordinate with Velocity/DSCR financing.',
      'Manufactured home LTRs fill a chronic workforce-housing gap.',
      'BRRRR inventory exists — true fixer-upper SFRs trade under $200K.',
    ],
    strStatus: 'Restrictive — STR is not the Conway play; focus on LTR and MTR.',
    typicalInvestor: 'Cash-flow LTR investor, rent-by-room operator, BRRRR.',
    priceRange: '$120,000 – $500,000',
  },
];

export function getSubmarket(slug: string) {
  return submarkets.find((s) => s.slug === slug);
}
