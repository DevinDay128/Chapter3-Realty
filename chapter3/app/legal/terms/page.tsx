import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Chapter 3 Realty website terms of service.',
  alternates: { canonical: '/legal/terms' },
};

export default function TermsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'Terms', href: '/legal/terms' }]} />

      <section className="bg-ivory-50 bg-grid py-20 border-b border-navy-900/10">
        <div className="container-wide max-w-4xl">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy-900">Home</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>Terms of Service</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1] mb-4">Terms of Service</h1>
          <p className="text-sm text-navy-900/60">
            Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide max-w-3xl prose-editorial">
          <p>
            By accessing {siteConfig.url} ("the Site"), you agree to these Terms of Service. If
            you do not agree, please do not use the Site.
          </p>

          <h2>Use of the Site</h2>
          <p>
            The Site is operated by {siteConfig.legalName}, a licensed South Carolina real estate
            brokerage. Content on the Site is provided for informational purposes only and does
            not constitute legal, tax, or investment advice.
          </p>

          <h2>Calculators and Tools</h2>
          <p>
            Calculators, rent estimators, and underwriting tools on the Site are provided as
            educational resources. Results are estimates only and are not guarantees of future
            performance, rental income, financing terms, or investment returns. Actual results
            depend on many variables outside our control. Do not make investment decisions
            solely based on output from these tools.
          </p>

          <h2>Listings and Market Data</h2>
          <p>
            Property listings, market statistics, and rental data are obtained from sources
            believed to be reliable but are not guaranteed to be accurate. Verify all data
            independently before making a real estate transaction decision.
          </p>

          <h2>Real Estate Brokerage</h2>
          <p>
            {siteConfig.legalName} is licensed by the South Carolina Real Estate Commission.
            Representation of buyers, sellers, landlords, or tenants is governed by separate
            written agreement. Site use alone does not create a brokerage relationship.
          </p>

          <h2>Affiliated Business Arrangement</h2>
          <p>
            {siteConfig.legalName} has a disclosed affiliated business relationship with{' '}
            {siteConfig.affiliations.brickwood.name} (NMLS #{siteConfig.affiliations.brickwood.nmls}).
            See our <Link href="/legal/afba">AfBA Disclosure</Link> for complete details.
          </p>

          <h2>Third-Party Links</h2>
          <p>
            The Site may contain links to third-party websites. We are not responsible for the
            content, privacy practices, or terms of third-party sites.
          </p>

          <h2>Disclaimer of Warranties</h2>
          <p>
            The Site is provided "as is" without warranties of any kind, express or implied,
            including warranties of merchantability, fitness for a particular purpose, or
            non-infringement.
          </p>

          <h2>Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, {siteConfig.legalName} shall not be liable for
            any indirect, incidental, special, consequential, or punitive damages arising from
            your use of the Site.
          </p>

          <h2>Governing Law</h2>
          <p>
            These Terms are governed by the laws of the State of South Carolina, without regard to
            its conflict of laws principles. Any disputes shall be resolved in the state or
            federal courts located in Horry County, South Carolina.
          </p>

          <h2>Changes to These Terms</h2>
          <p>
            We may update these Terms at any time. Continued use of the Site after changes
            constitutes acceptance of the revised Terms.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these Terms? Contact us at{' '}
            <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
