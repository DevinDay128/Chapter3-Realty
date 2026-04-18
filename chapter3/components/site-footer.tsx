import Link from 'next/link';
import { siteConfig } from '@/lib/site-config';

const columns = [
  {
    heading: 'Invest',
    links: [
      { label: 'Investor Hub', href: '/invest' },
      { label: 'Grand Investor Tool', href: '/tools' },
      { label: 'Building Analyses', href: '/invest/buildings' },
      { label: 'Submarkets', href: '/invest/submarkets' },
      { label: 'STR Regulations', href: '/invest/str-regulations' },
      { label: 'Market Report', href: '/invest/market-report' },
    ],
  },
  {
    heading: 'Tools',
    links: [
      { label: 'DSCR Calculator', href: '/tools/dscr' },
      { label: 'Rent Estimator', href: '/tools/rent-estimator' },
      { label: 'Vacation Rental ROI', href: '/tools/str-roi' },
      { label: 'Cap Rate', href: '/tools/cap-rate' },
      { label: 'Cash-on-Cash', href: '/tools/cash-on-cash' },
      { label: 'Break-Even Occupancy', href: '/tools/break-even' },
      { label: '1031 Timeline', href: '/tools/1031-timeline' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Team', href: '/about/team' },
      { label: 'Journal', href: '/blog' },
      { label: 'Contact', href: '/contact' },
      { label: 'Licensing', href: '/about/licensing' },
    ],
  },
  {
    heading: 'Buyers & Sellers',
    links: [
      { label: 'For Buyers', href: '/buyers' },
      { label: 'For Sellers', href: '/sellers' },
      { label: 'Home Valuation', href: '/sellers/valuation' },
      { label: 'Relocation Guide', href: '/buyers/relocation' },
      { label: 'Search Listings', href: siteConfig.cinc.searchUrl },
    ],
  },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { contact, affiliations, licensing } = siteConfig;

  return (
    <footer className="bg-navy-900 text-ivory-50">
      <div className="container-wide py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-baseline gap-2">
              <span className="font-serif text-3xl tracking-tight">
                Chapter<span className="text-brass-400"> 3</span>
              </span>
            </Link>
            <p className="mt-4 text-ivory-50/70 max-w-sm text-sm leading-relaxed">
              {siteConfig.description}
            </p>
            <address className="not-italic mt-6 text-sm text-ivory-50/70 space-y-1">
              <div className="font-medium text-ivory-50">{siteConfig.legalName}</div>
              <div>{contact.address.street}</div>
              <div>
                {contact.address.city}, {contact.address.state} {contact.address.zip}
              </div>
              <div className="pt-2">
                <a href={`tel:${contact.phone}`} className="hover:text-brass-400">
                  {contact.phoneDisplay}
                </a>
              </div>
              <div>
                <a href={`mailto:${contact.email}`} className="hover:text-brass-400">
                  {contact.email}
                </a>
              </div>
            </address>

            <div className="flex gap-4 mt-6">
              {Object.entries(siteConfig.social).map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  rel="noopener"
                  target="_blank"
                  className="text-ivory-50/50 hover:text-brass-400 text-xs uppercase tracking-wider"
                >
                  {key}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {columns.map((col) => (
              <div key={col.heading}>
                <div className="eyebrow text-brass-400 mb-4">{col.heading}</div>
                <ul className="space-y-2 text-sm">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-ivory-50/70 hover:text-ivory-50">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ivory-50/15 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-ivory-50/50">
          <div>
            © {year} {siteConfig.legalName}. All rights reserved.
            Brokerage license: {licensing.brokerageLicense}. Broker-in-Charge: {licensing.brokerInCharge}.
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
            <Link href="/legal/privacy" className="hover:text-ivory-50">Privacy</Link>
            <Link href="/legal/terms" className="hover:text-ivory-50">Terms</Link>
            <Link href="/legal/accessibility" className="hover:text-ivory-50">Accessibility</Link>
            <Link href="/legal/fair-housing" className="hover:text-ivory-50">Fair Housing</Link>
            <Link href="/legal/afba" className="hover:text-ivory-50">AfBA Disclosure</Link>
          </div>
        </div>

        <div className="mt-6 text-xs text-ivory-50/40 leading-relaxed">
          <strong className="text-ivory-50/60">RESPA Affiliated Business Arrangement Disclosure.</strong>{' '}
          {siteConfig.legalName} has a business relationship with {affiliations.brickwood.name} (NMLS #
          {affiliations.brickwood.nmls}). Because of this relationship, this referral may provide{' '}
          {siteConfig.legalName} a financial or other benefit. You are NOT required to use{' '}
          {affiliations.brickwood.name} as a condition for purchase, sale, or refinance of the subject
          property. There are frequently other providers of these services available to you. You are free
          to shop around to determine that you are receiving the best services and the best rate for
          these services. See our full{' '}
          <Link href="/legal/afba" className="underline hover:text-ivory-50">
            AfBA Disclosure
          </Link>{' '}
          for complete details.
        </div>
      </div>
    </footer>
  );
}
