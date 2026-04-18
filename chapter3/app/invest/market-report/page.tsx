import Link from 'next/link';
import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'Myrtle Beach STR Market Report',
  description: 'Monthly short-term rental and investor market report for Myrtle Beach and the Grand Strand. Nightly rates, occupancy, inventory, and DSCR benchmarks.',
  alternates: { canonical: '/invest/market-report' },
};

export default function MarketReportPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Investor Hub', href: '/invest' },
          { name: 'Market Report', href: '/invest/market-report' },
        ]}
      />

      <section className="bg-ivory-50 bg-grid py-20 md:py-24 border-b border-navy-900/10">
        <div className="container-wide">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/invest" className="hover:text-navy-900">Investor Hub</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>Market Report</span>
          </nav>
          <div className="eyebrow mb-4">Monthly Research · Current Issue</div>
          <h1 className="font-serif text-display-lg leading-[1] mb-8 max-w-4xl">
            Myrtle Beach STR
            <br />
            <span className="italic text-brass-600">Market Report.</span>
          </h1>
          <p className="text-xl md:text-2xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            Original monthly data on Grand Strand short-term rental performance, investor activity,
            and DSCR benchmarks. Built from AirROI, MLS, and our own transaction data.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide max-w-4xl">
          <div className="bg-ivory-50 border border-dashed border-navy-900/30 p-10">
            <div className="eyebrow mb-4">First Issue — Publishing Q2 2026</div>
            <h2 className="font-serif text-3xl mb-4 leading-snug">
              The first market report is in production.
            </h2>
            <p className="text-navy-900/75 leading-relaxed mb-6">
              Subscribe to get the first issue the day it publishes — plus each monthly update
              thereafter. No drip sequence, no pitch. Just the report.
            </p>
            <Link href="/contact" className="btn-primary">Subscribe →</Link>
          </div>

          <div className="mt-16 prose-editorial">
            <h2>What the report covers</h2>
            <ul>
              <li>Median nightly rates by submarket and property type</li>
              <li>Occupancy trends month-over-month and year-over-year</li>
              <li>Active STR inventory and booking velocity</li>
              <li>Median sale prices, days on market, and investor share of closings</li>
              <li>DSCR benchmarks — what ratio current rents support at current rates</li>
              <li>Notable regulatory changes or pending ordinances</li>
              <li>Three market calls for the next 30 days</li>
            </ul>

            <h2>Methodology</h2>
            <p>
              Data sources include live AirROI feeds, MLS transactional data, AirDNA research
              subscriptions, and our own transaction history. Where data differs across sources,
              we disclose which source and why we chose it.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
