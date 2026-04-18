import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'Fair Housing Statement',
  description: 'Chapter 3 Realty fair housing statement and equal opportunity commitment.',
  alternates: { canonical: '/legal/fair-housing' },
};

export default function FairHousingPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'Fair Housing', href: '/legal/fair-housing' }]} />

      <section className="bg-ivory-50 bg-grid py-20 border-b border-navy-900/10">
        <div className="container-wide max-w-4xl">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy-900">Home</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>Fair Housing</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1]">Fair Housing Statement</h1>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide max-w-3xl prose-editorial">
          <p>
            {siteConfig.legalName} fully supports and complies with the Federal Fair Housing Act
            and all applicable state and local fair housing laws. We do not discriminate against
            any person in the sale, rental, or financing of housing based on:
          </p>
          <ul>
            <li>Race</li>
            <li>Color</li>
            <li>Religion</li>
            <li>National origin</li>
            <li>Sex (including gender identity and sexual orientation)</li>
            <li>Familial status</li>
            <li>Disability</li>
            <li>Any other protected class under applicable law</li>
          </ul>

          <h2>Equal Housing Opportunity</h2>
          <p>
            All real estate advertising by {siteConfig.legalName} is subject to the Fair Housing
            Act which makes it illegal to advertise any preference, limitation, or discrimination
            based on protected class status, or intent to make such preference or limitation.
          </p>

          <h2>Reporting Discrimination</h2>
          <p>
            If you believe you have experienced housing discrimination, you may file a complaint
            with:
          </p>
          <ul>
            <li>
              U.S. Department of Housing and Urban Development (HUD):{' '}
              <a href="https://www.hud.gov/fairhousing" rel="noopener">hud.gov/fairhousing</a> or
              call 1-800-669-9777
            </li>
            <li>
              South Carolina Human Affairs Commission:{' '}
              <a href="https://schac.sc.gov/" rel="noopener">schac.sc.gov</a>
            </li>
          </ul>

          <h2>Accessibility</h2>
          <p>
            {siteConfig.legalName} is committed to making our services accessible to people with
            disabilities. If you need accommodation to access our services, please{' '}
            <Link href="/contact">contact us</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
