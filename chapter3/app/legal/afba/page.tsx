import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'Affiliated Business Arrangement Disclosure',
  description: 'RESPA Affiliated Business Arrangement disclosure for Chapter 3 Realty and BrickWood Mortgage.',
  alternates: { canonical: '/legal/afba' },
};

export default function AfBAPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'AfBA Disclosure', href: '/legal/afba' }]} />

      <section className="bg-ivory-50 bg-grid py-20 border-b border-navy-900/10">
        <div className="container-wide max-w-4xl">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy-900">Home</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>AfBA Disclosure</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1] mb-4">
            Affiliated Business Arrangement Disclosure
          </h1>
          <p className="text-sm text-navy-900/60">
            Required under RESPA (Real Estate Settlement Procedures Act)
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide max-w-3xl prose-editorial">
          <p>
            <strong>To:</strong> Prospective clients of {siteConfig.legalName}
            <br />
            <strong>From:</strong> {siteConfig.legalName}
            <br />
            <strong>Property or Loan:</strong> Various
            <br />
            <strong>Date:</strong>{' '}
            {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>

          <p>
            This is to give you notice that {siteConfig.legalName} and{' '}
            {siteConfig.affiliations.brickwood.name} (NMLS #{siteConfig.affiliations.brickwood.nmls})
            have a business relationship. The nature of this relationship is common ownership.
            Because of this relationship, a referral from {siteConfig.legalName} to{' '}
            {siteConfig.affiliations.brickwood.name} (or vice versa) may provide{' '}
            {siteConfig.legalName} a financial or other benefit.
          </p>

          <h2>Estimated Range of Charges</h2>
          <p>
            Set forth below is the estimated charge or range of charges for the settlement services
            listed. You are NOT required to use the listed provider(s) as a condition for
            settlement of your loan, purchase, sale, or refinance of the subject property.
          </p>
          <p>
            <strong>THERE ARE FREQUENTLY OTHER SETTLEMENT SERVICE PROVIDERS AVAILABLE WITH
            SIMILAR SERVICES. YOU ARE FREE TO SHOP AROUND TO DETERMINE THAT YOU ARE RECEIVING THE
            BEST SERVICES AND THE BEST RATE FOR THESE SERVICES.</strong>
          </p>

          <h2>Provider: {siteConfig.affiliations.brickwood.name}</h2>
          <p>
            Services: Mortgage origination, underwriting, and funding for residential and
            investment property loans.
          </p>
          <p>
            Estimated charges:
          </p>
          <ul>
            <li>Origination fee: 0.0% – 2.0% of loan amount</li>
            <li>Application fee: $0 – $500</li>
            <li>Processing / underwriting: $0 – $1,500</li>
            <li>Rate lock / discount points: varies by program and market</li>
          </ul>
          <p>
            Exact charges depend on loan product, property type, credit profile, and market
            conditions at time of lock. You will receive a Loan Estimate with exact figures
            within three business days of your loan application.
          </p>

          <h2>Provider: {siteConfig.legalName}</h2>
          <p>
            Services: Real estate brokerage representation for buyers, sellers, landlords, and
            tenants in South Carolina.
          </p>
          <p>
            Commission is typically negotiated at listing or buyer representation engagement and
            disclosed in the applicable agreement.
          </p>

          <h2>Acknowledgment</h2>
          <p>
            I/we have read this disclosure form and understand that {siteConfig.legalName} is
            referring me/us to purchase mortgage services from{' '}
            {siteConfig.affiliations.brickwood.name} (or vice versa) and may receive a financial
            or other benefit as the result of this referral.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this disclosure? Contact us at{' '}
            <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a> or{' '}
            {siteConfig.contact.phoneDisplay}.
          </p>
        </div>
      </section>
    </>
  );
}
