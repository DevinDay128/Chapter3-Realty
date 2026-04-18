export const siteConfig = {
  name: 'Chapter 3 Realty',
  legalName: 'Chapter 3 Realty LLC',
  url: 'https://chapter3realty.com',
  description:
    'The Myrtle Beach investor-focused brokerage. DSCR financing, STR analysis, and condo-by-condo ROI data for serious real estate investors.',
  tagline: 'Myrtle Beach real estate, written for investors.',
  // Contact / NAP (Name, Address, Phone) — update before launch
  contact: {
    phone: '+1-843-XXX-XXXX',
    phoneDisplay: '(843) XXX-XXXX',
    email: 'hello@chapter3realty.com',
    address: {
      street: 'TBD Suite #',
      city: 'Myrtle Beach',
      state: 'SC',
      zip: 'TBD',
      country: 'US',
    },
    geo: { latitude: 33.6891, longitude: -78.8867 },
    hours: 'Mo-Fr 09:00-18:00, Sa 10:00-16:00',
  },
  social: {
    facebook: 'https://facebook.com/chapter3realty',
    instagram: 'https://instagram.com/chapter3realty',
    linkedin: 'https://linkedin.com/company/chapter3realty',
    youtube: 'https://youtube.com/@chapter3realty',
    biggerpockets: 'https://biggerpockets.com/users/chapter3realty',
  },
  licensing: {
    brokerageLicense: 'SC #TBD',
    brokerInCharge: 'Timmy Nash',
    founder: 'Devin [Last Name]',
  },
  affiliations: {
    brickwood: {
      name: 'BrickWood Mortgage',
      nmls: '189497',
      url: 'https://brickwoodmortgage.com',
    },
  },
  cinc: {
    searchUrl: 'https://search.chapter3realty.com', // your CINC IDX subdomain
  },
} as const;

export type SiteConfig = typeof siteConfig;
