import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'Licensing & Credentials',
  description: 'Chapter 3 Realty licensing, credentials, and regulatory bodies.',
  alternates: { canonical: '/about/licensing' },
};

export default function LicensingPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'About', href: '/about' },
          { name: 'Licensing', href: '/about/licensing' },
        ]}
      />

      <section className="bg-ivory-50 bg-grid py-20 border-b border-navy-900/10">
        <div className="container-wide">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/about" className="hover:text-navy-900">About</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>Licensing</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1] mb-6">Licensing & Credentials</h1>
          <p className="text-xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            Full transparency on licensure, regulatory bodies, and professional affiliations.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide max-w-4xl">
          <div className="prose-editorial">
            <h2>Brokerage</h2>
            <p>
              <strong>{siteConfig.legalName}</strong><br />
              South Carolina Real Estate Brokerage License: {siteConfig.licensing.brokerageLicense}<br />
              Broker-in-Charge: {siteConfig.licensing.brokerInCharge}<br />
              Regulated by the South Carolina Real Estate Commission (SCREC)
            </p>

            <h2>Affiliated Mortgage</h2>
            <p>
              <strong>{siteConfig.affiliations.brickwood.name}</strong><br />
              NMLS Company ID: #{siteConfig.affiliations.brickwood.nmls}<br />
              Regulated by the South Carolina Board of Financial Institutions and the Nationwide
              Multistate Licensing System (NMLS). Common ownership disclosed via our{' '}
              <Link href="/legal/afba">Affiliated Business Arrangement disclosure</Link>.
            </p>

            <h2>Professional Memberships</h2>
            <ul>
              <li>Coastal Carolinas Association of REALTORS® (CCAR)</li>
              <li>South Carolina REALTORS® (SCR)</li>
              <li>National Association of REALTORS® (NAR)</li>
              <li>Multiple Listing Service (MLS) participation</li>
            </ul>

            <h2>Regulatory Resources</h2>
            <ul>
              <li>
                <a href="https://llr.sc.gov/re/" rel="noopener">South Carolina Real Estate Commission</a>
              </li>
              <li>
                <a href="https://www.nmlsconsumeraccess.org/" rel="noopener">NMLS Consumer Access</a>
              </li>
              <li>
                <a href="https://www.nar.realtor/" rel="noopener">National Association of REALTORS®</a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
