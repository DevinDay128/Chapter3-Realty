import Link from 'next/link';
import type { Metadata } from 'next';
import { buildings } from '@/content/buildings/data';
import { submarkets } from '@/content/submarkets/data';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'Myrtle Beach Condo Investment Analysis — Building Library',
  description:
    'Building-by-building investment analysis for Myrtle Beach oceanfront condos. HOA dues, STR status, occupancy data, and net yield for the most-traded buildings on the Grand Strand.',
  alternates: { canonical: '/invest/buildings' },
};

export default function BuildingsIndexPage() {
  // Group by submarket
  const bySubmarket = submarkets.map((sub) => ({
    ...sub,
    buildings: buildings.filter((b) => b.submarket === sub.slug),
  }));

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Investor Hub', href: '/invest' },
          { name: 'Buildings', href: '/invest/buildings' },
        ]}
      />

      <section className="bg-ivory-50 bg-grid py-20 md:py-24 border-b border-navy-900/10">
        <div className="container-wide">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/invest" className="hover:text-navy-900">Investor Hub</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>Buildings</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1] mb-6 max-w-4xl">
            Condo-by-condo
            <br />
            <span className="italic text-brass-600">investment analysis.</span>
          </h1>
          <p className="text-xl md:text-2xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            HOA posture, STR program, historic occupancy, net yield. Independent research on the
            most-traded oceanfront buildings in Myrtle Beach and North Myrtle Beach.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide space-y-20">
          {bySubmarket.map((sub) =>
            sub.buildings.length === 0 ? null : (
              <div key={sub.slug}>
                <div className="flex items-baseline justify-between mb-8">
                  <h2 className="font-serif text-3xl md:text-4xl">{sub.name}</h2>
                  <Link href={`/invest/${sub.slug}`} className="text-sm text-brass-600 uppercase tracking-wider hover:text-brass-500">
                    Submarket research →
                  </Link>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-navy-900/15">
                  {sub.buildings.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/invest/buildings/${b.slug}`}
                      className="bg-ivory-50 p-8 hover:bg-ivory-100 transition-colors group min-h-[220px] flex flex-col"
                    >
                      <div className="eyebrow mb-4">
                        {b.oceanfront ? 'Oceanfront' : 'Interior'} ·{' '}
                        {b.strProgram === 'on-site'
                          ? 'On-site STR program'
                          : b.strProgram === 'owner-managed'
                            ? 'Owner-managed STR'
                            : b.strProgram === 'restricted'
                              ? 'STR restricted'
                              : 'Hybrid'}
                      </div>
                      <h3 className="font-serif text-2xl mb-3 group-hover:text-brass-600 transition-colors">
                        {b.name}
                      </h3>
                      <p className="text-sm text-navy-900/70 flex-1">{b.address.street}</p>
                      <div className="mt-4 text-brass-600 text-sm uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                        Open analysis →
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          )}

          {buildings.length < 10 && (
            <div className="bg-ivory-50 border border-dashed border-navy-900/30 p-10 text-center">
              <div className="eyebrow mb-3">Building library in progress</div>
              <p className="font-serif text-2xl max-w-2xl mx-auto leading-snug">
                We're publishing analyses for the 10 highest-traffic oceanfront buildings first,
                expanding to 80+ over time. Want a specific building prioritized?
              </p>
              <Link href="/contact" className="btn-primary mt-6 inline-flex">
                Request an Analysis
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
