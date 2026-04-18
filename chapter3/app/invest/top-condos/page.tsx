import Link from 'next/link';
import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'Top Performing Myrtle Beach Condos — Ranked by Rental Income',
  description: 'The best-performing oceanfront condo buildings in Myrtle Beach ranked by average annual rental income. Updated quarterly with AirROI data.',
  alternates: { canonical: '/invest/top-condos' },
};

export default function TopCondosPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Investor Hub', href: '/invest' },
          { name: 'Top Condos', href: '/invest/top-condos' },
        ]}
      />

      <section className="bg-ivory-50 bg-grid py-20 border-b border-navy-900/10">
        <div className="container-wide">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/invest" className="hover:text-navy-900">Investor Hub</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>Top Condos</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1] mb-6 max-w-4xl">
            Top-performing
            <br />
            <span className="italic text-brass-600">condo buildings.</span>
          </h1>
          <p className="text-xl md:text-2xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            Grand Strand oceanfront condos ranked by average annual STR revenue. Quarterly update
            built on live AirROI data.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide max-w-4xl">
          <div className="bg-ivory-50 border border-dashed border-navy-900/30 p-10 text-center">
            <div className="eyebrow mb-3">In development</div>
            <p className="font-serif text-2xl max-w-2xl mx-auto leading-snug mb-6">
              The Top Condos ranking launches with the first Market Report issue, powered by
              AirROI's condo-level revenue data.
            </p>
            <div className="flex justify-center gap-3">
              <Link href="/invest/buildings" className="btn-primary">Browse Building Library</Link>
              <Link href="/contact" className="btn-secondary">Early Access</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
