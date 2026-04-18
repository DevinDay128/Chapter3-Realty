import type { Metadata } from 'next';
import Link from 'next/link';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';
import { ValuationForm } from '@/components/valuation-form';

export const metadata: Metadata = {
  title: 'Free Myrtle Beach Home Valuation',
  description: 'Request a comp-based home valuation for your Myrtle Beach property. Free, no obligation, returned within 24 hours.',
  alternates: { canonical: '/sellers/valuation' },
};

export default function ValuationPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Sellers', href: '/sellers' },
          { name: 'Valuation', href: '/sellers/valuation' },
        ]}
      />

      <section className="bg-ivory-50 bg-grid py-20 border-b border-navy-900/10">
        <div className="container-wide">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/sellers" className="hover:text-navy-900">Sellers</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>Valuation</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1] mb-6">Free Home Valuation</h1>
          <p className="text-xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            Comp-based pricing range, returned within 24 hours.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-16">
        <div className="container-wide max-w-3xl">
          <ValuationForm />
        </div>
      </section>
    </>
  );
}
