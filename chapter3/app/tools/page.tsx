import Link from 'next/link';
import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'The Grand Investor Tool — Myrtle Beach Real Estate Calculators',
  description:
    'Free calculators for Myrtle Beach real estate investors. DSCR loans, rent estimation, STR ROI, cap rate, cash-on-cash, break-even occupancy, and 1031 exchange timelines.',
  alternates: { canonical: '/tools' },
};

const tools = [
  {
    slug: 'dscr',
    name: 'DSCR Calculator',
    desc: 'Debt-Service Coverage Ratio — the metric investment lenders actually qualify on.',
    category: 'Financing',
  },
  {
    slug: 'rent-estimator',
    name: 'Rent Estimator',
    desc: 'Long-term rent comps blended with live AirROI short-term rental data.',
    category: 'Rental Data',
  },
  {
    slug: 'str-roi',
    name: 'STR ROI Analyzer',
    desc: 'Full vacation rental pro forma — gross revenue, opex, cash flow, cap rate.',
    category: 'Rental Data',
  },
  {
    slug: 'cap-rate',
    name: 'Cap Rate Calculator',
    desc: 'Net operating income divided by purchase price — the standard investor benchmark.',
    category: 'Underwriting',
  },
  {
    slug: 'cash-on-cash',
    name: 'Cash-on-Cash Return',
    desc: 'Annual pre-tax cash flow over total cash invested.',
    category: 'Underwriting',
  },
  {
    slug: 'break-even',
    name: 'Break-Even Occupancy',
    desc: 'The nightly booking percentage required to cover expenses.',
    category: 'Underwriting',
  },
  {
    slug: '1031-timeline',
    name: '1031 Exchange Timeline',
    desc: '45-day identification and 180-day closing deadlines from sale date.',
    category: 'Tax',
  },
];

export default function ToolsHubPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Tools', href: '/tools' },
        ]}
      />
      <section className="bg-ivory-50 bg-grid py-20 md:py-24 border-b border-navy-900/10">
        <div className="container-wide">
          <div className="eyebrow mb-6">The Grand Investor Tool</div>
          <h1 className="font-serif text-display-lg leading-[1] mb-8 max-w-4xl">
            Seven calculators.
            <br />
            <span className="italic text-brass-600">One underwriting stack.</span>
          </h1>
          <p className="text-xl md:text-2xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            Everything we use to underwrite our own deals — published free. Use any tool
            standalone, or run a full deal through the stack.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-navy-900/15">
            {tools.map((t) => (
              <Link
                key={t.slug}
                href={`/tools/${t.slug}`}
                className="bg-ivory-100 p-10 hover:bg-ivory-50 transition-colors group min-h-[240px] flex flex-col"
              >
                <div className="eyebrow mb-4">{t.category}</div>
                <h2 className="font-serif text-2xl mb-4 group-hover:text-brass-600 transition-colors">
                  {t.name}
                </h2>
                <p className="text-navy-900/70 leading-relaxed flex-1">{t.desc}</p>
                <div className="mt-6 text-brass-600 text-sm uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  Open →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-900 text-ivory-50 py-20">
        <div className="container-wide text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-display-md mb-6">Want the whole deal run?</h2>
          <p className="text-ivory-50/75 text-lg mb-8">
            Send us an address. We'll build a complete underwrite — every tool output, plus rent
            comps, DSCR scenario, and our honest take.
          </p>
          <Link href="/contact" className="btn-brass">Request Full Analysis →</Link>
        </div>
      </section>
    </>
  );
}
