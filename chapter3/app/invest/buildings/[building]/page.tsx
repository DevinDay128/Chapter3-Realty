import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { buildings, getBuilding } from '@/content/buildings/data';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';
import { BuildingSchema } from '@/components/schema/building-schema';

interface Props {
  params: { building: string };
}

export async function generateStaticParams() {
  return buildings.map((b) => ({ building: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = getBuilding(params.building);
  if (!b) return {};
  return {
    title: `${b.name} — Investment Analysis`,
    description: `Independent investor analysis of ${b.name} in ${b.submarketName}. HOA, STR status, occupancy patterns, and cash flow expectations.`,
    alternates: { canonical: `/invest/buildings/${b.slug}` },
  };
}

export default function BuildingPage({ params }: Props) {
  const b = getBuilding(params.building);
  if (!b) notFound();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Investor Hub', href: '/invest' },
          { name: 'Buildings', href: '/invest/buildings' },
          { name: b.name, href: `/invest/buildings/${b.slug}` },
        ]}
      />
      <BuildingSchema
        name={b.name}
        description={b.summary}
        slug={b.slug}
        address={b.address}
        latitude={b.geo?.lat}
        longitude={b.geo?.lng}
      />

      <section className="bg-ivory-50 bg-grid py-20 border-b border-navy-900/10">
        <div className="container-wide">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/invest" className="hover:text-navy-900">Investor Hub</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <Link href="/invest/buildings" className="hover:text-navy-900">Buildings</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>{b.name}</span>
          </nav>
          <div className="eyebrow mb-3">
            {b.oceanfront ? 'Oceanfront' : 'Interior'} · {b.submarketName}
          </div>
          <h1 className="font-serif text-display-lg leading-[1] mb-6 max-w-4xl">{b.name}</h1>
          <address className="not-italic text-lg text-navy-900/70 font-serif">
            {b.address.street}, {b.address.city}, {b.address.state} {b.address.zip}
          </address>
        </div>
      </section>

      <section className="bg-ivory-100 py-12 border-b border-navy-900/10">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-navy-900/15">
            {b.stats.map((stat) => (
              <div key={stat.label} className="bg-ivory-100 p-6">
                <div className="eyebrow mb-2">{stat.label}</div>
                <div className="font-serif text-2xl text-navy-900">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory-50 py-20">
        <div className="container-wide grid md:grid-cols-12 gap-16">
          <div className="md:col-span-8">
            <div className="eyebrow mb-4">Summary</div>
            <div className="prose-editorial">
              <p>{b.summary}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-16">
              <div>
                <div className="eyebrow mb-4">What Works</div>
                <ul className="space-y-4">
                  {b.pros.map((p, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-brass-500 font-serif text-xl leading-none">+</span>
                      <span className="text-navy-900/85 leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="eyebrow mb-4">What to Watch</div>
                <ul className="space-y-4">
                  {b.cons.map((c, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-navy-900/60 font-serif text-xl leading-none">−</span>
                      <span className="text-navy-900/85 leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-16">
              <div className="eyebrow mb-4">Typical Unit</div>
              <p className="text-lg text-navy-900/85">{b.typicalUnit}</p>
            </div>

            <div className="mt-12">
              <div className="eyebrow mb-4">HOA Due Diligence</div>
              <p className="text-lg text-navy-900/85">{b.hoaNotes}</p>
            </div>
          </div>

          <aside className="md:col-span-4">
            <div className="bg-navy-900 text-ivory-50 p-8 sticky top-28">
              <div className="eyebrow text-brass-400 mb-4">Run This Building</div>
              <p className="text-ivory-50/85 text-sm mb-6 leading-relaxed">
                Send us the unit number or MLS link. We'll pull comps, run the DSCR scenario, and
                return complete underwriting within 24 hours.
              </p>
              <Link href="/contact" className="btn-brass w-full justify-between">
                <span>Request Underwriting</span>
                <span>→</span>
              </Link>
              <div className="my-6 h-px bg-ivory-50/15" />
              <Link
                href={`/invest/${b.submarket}`}
                className="block text-sm text-ivory-50/70 hover:text-ivory-50 mb-3"
              >
                ← {b.submarketName} submarket research
              </Link>
              <Link href="/tools" className="block text-sm text-ivory-50/70 hover:text-ivory-50">
                Open the Grand Investor Tool →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
