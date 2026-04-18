import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { submarkets, getSubmarket } from '@/content/submarkets/data';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';
import { PlaceSchema } from '@/components/schema/place-schema';
import { FAQSchema } from '@/components/schema/faq-schema';

interface Props {
  params: { submarket: string };
}

export async function generateStaticParams() {
  return submarkets.map((s) => ({ submarket: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const sub = getSubmarket(params.submarket);
  if (!sub) return {};
  return {
    title: `${sub.name} Real Estate Investment Guide`,
    description: `${sub.name} investor research — ${sub.tagline} Market data, STR regulations, and cash flow expectations.`,
    alternates: { canonical: `/invest/${sub.slug}` },
  };
}

export default function SubmarketPage({ params }: Props) {
  const sub = getSubmarket(params.submarket);
  if (!sub) notFound();

  const faqs = [
    {
      question: `Can you do short-term rentals in ${sub.name}?`,
      answer: sub.strStatus,
    },
    {
      question: `What is the typical price range for ${sub.name} investment properties?`,
      answer: `${sub.name} investment properties typically fall in the ${sub.priceRange} range depending on beachfront status, unit size, and building amenities.`,
    },
    {
      question: `Who is a typical ${sub.name} real estate investor?`,
      answer: sub.typicalInvestor,
    },
  ];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Investor Hub', href: '/invest' },
          { name: sub.name, href: `/invest/${sub.slug}` },
        ]}
      />
      <PlaceSchema
        name={sub.name}
        description={sub.description}
        latitude={sub.geo.lat}
        longitude={sub.geo.lng}
      />
      <FAQSchema items={faqs} />

      {/* Hero */}
      <section className="bg-ivory-50 bg-grid py-20 md:py-24 border-b border-navy-900/10">
        <div className="container-wide">
          <nav className="eyebrow mb-8" aria-label="Breadcrumb">
            <Link href="/invest" className="hover:text-navy-900">Investor Hub</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>{sub.name}</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1] mb-6 max-w-4xl">
            {sub.name}
          </h1>
          <p className="text-xl md:text-2xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            {sub.tagline}
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ivory-100 py-16 border-b border-navy-900/10">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-navy-900/15">
            {sub.stats.map((stat) => (
              <div key={stat.label} className="bg-ivory-100 p-8">
                <div className="eyebrow mb-3">{stat.label}</div>
                <div className="font-serif text-3xl text-navy-900">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="bg-ivory-50 py-20">
        <div className="container-wide grid md:grid-cols-12 gap-16">
          <div className="md:col-span-8">
            <div className="eyebrow mb-4">Overview</div>
            <div className="prose-editorial">
              <p>{sub.description}</p>
            </div>

            <div className="mt-16">
              <div className="eyebrow mb-4">The Investor Thesis</div>
              <h2 className="font-serif text-3xl md:text-4xl mb-8">
                What works here, and why.
              </h2>
              <ol className="space-y-6">
                {sub.thesis.map((point, i) => (
                  <li key={i} className="flex gap-5 items-start">
                    <span className="font-serif text-2xl text-brass-500 leading-none pt-1">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="text-navy-900/85 text-lg leading-relaxed">{point}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="md:col-span-4">
            <div className="bg-navy-900 text-ivory-50 p-8 sticky top-28">
              <div className="eyebrow text-brass-400 mb-4">{sub.name} Snapshot</div>
              <dl className="space-y-5 text-sm">
                <div>
                  <dt className="text-ivory-50/60 uppercase tracking-wide text-xs mb-1">
                    Price Range
                  </dt>
                  <dd className="font-serif text-xl">{sub.priceRange}</dd>
                </div>
                <div>
                  <dt className="text-ivory-50/60 uppercase tracking-wide text-xs mb-1">
                    STR Status
                  </dt>
                  <dd className="text-ivory-50/85 leading-relaxed">{sub.strStatus}</dd>
                </div>
                <div>
                  <dt className="text-ivory-50/60 uppercase tracking-wide text-xs mb-1">
                    Typical Investor
                  </dt>
                  <dd className="text-ivory-50/85 leading-relaxed">{sub.typicalInvestor}</dd>
                </div>
              </dl>
              <div className="mt-8 space-y-3">
                <Link href="/contact" className="btn-brass w-full justify-between">
                  <span>Analyze a {sub.name} Deal</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/tools"
                  className="btn-secondary w-full justify-between !text-ivory-50 !border-ivory-50 hover:!bg-ivory-50 hover:!text-navy-900"
                >
                  <span>Run the Numbers</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ivory-100 py-20">
        <div className="container-wide max-w-4xl">
          <div className="eyebrow mb-4">Frequently Asked</div>
          <h2 className="font-serif text-display-md mb-12">{sub.name}, answered.</h2>
          <dl className="space-y-10">
            {faqs.map((f) => (
              <div key={f.question} className="border-t border-navy-900/15 pt-8">
                <dt className="font-serif text-2xl mb-4 text-navy-900">{f.question}</dt>
                <dd className="text-navy-900/75 leading-relaxed text-lg">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Cross-links */}
      <section className="bg-ivory-50 py-16 border-t border-navy-900/10">
        <div className="container-wide">
          <div className="eyebrow mb-6">Other submarkets</div>
          <div className="flex flex-wrap gap-3">
            {submarkets
              .filter((s) => s.slug !== sub.slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={`/invest/${s.slug}`}
                  className="text-sm px-4 py-2 border border-navy-900/20 hover:border-navy-900 transition-colors"
                >
                  {s.name}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
