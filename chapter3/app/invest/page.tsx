import Link from 'next/link';
import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';
import { FAQSchema } from '@/components/schema/faq-schema';

export const metadata: Metadata = {
  title: 'Myrtle Beach Investment Real Estate | Investor Hub',
  description:
    'The complete Myrtle Beach real estate investor resource. DSCR calculators, building-by-building condo analyses, STR regulations, and live market data for Horry and Georgetown County investors.',
  alternates: { canonical: '/invest' },
  openGraph: {
    title: 'Myrtle Beach Investor Hub',
    description:
      'DSCR calculators, condo-by-condo ROI, and live short-term rental data for Myrtle Beach real estate investors.',
  },
};

const submarkets = [
  { name: 'Myrtle Beach', href: '/invest/myrtle-beach', blurb: 'Oceanfront condos, resort STRs, and the 17 Business corridor.' },
  { name: 'North Myrtle Beach', href: '/invest/north-myrtle-beach', blurb: 'Family-oriented STRs, Cherry Grove, Ocean Drive.' },
  { name: 'Surfside Beach', href: '/invest/surfside-beach', blurb: 'The "Family Beach" — lower nightly rates, higher occupancy.' },
  { name: 'Garden City', href: '/invest/garden-city', blurb: 'Pier-adjacent STRs with strong shoulder-season bookings.' },
  { name: 'Murrells Inlet', href: '/invest/murrells-inlet', blurb: 'Marshwalk proximity, LTR opportunities, mid-term rental strength.' },
  { name: 'Pawleys Island', href: '/invest/pawleys-island', blurb: 'Luxury STRs, historic rentals, slower-paced clientele.' },
  { name: 'Little River', href: '/invest/little-river', blurb: 'Emerging value market, NC border, workforce LTR demand.' },
  { name: 'Conway', href: '/invest/conway', blurb: 'CCU student housing, LTR cash flow, lower price points.' },
];

const calculators = [
  { name: 'DSCR Calculator', href: '/tools/dscr', desc: 'Qualify investment properties by debt-service coverage ratio.' },
  { name: 'Rent Estimator', href: '/tools/rent-estimator', desc: 'MLS + AirROI blend for long-term and short-term rent comps.' },
  { name: 'STR ROI Analyzer', href: '/tools/str-roi', desc: 'Gross revenue, expenses, and cash flow for vacation rentals.' },
  { name: 'Cap Rate', href: '/tools/cap-rate', desc: 'Net operating income over purchase price.' },
  { name: 'Cash-on-Cash Return', href: '/tools/cash-on-cash', desc: 'Annual cash flow relative to cash invested.' },
  { name: 'Break-Even Occupancy', href: '/tools/break-even', desc: 'The STR occupancy threshold for positive cash flow.' },
  { name: '1031 Exchange Timeline', href: '/tools/1031-timeline', desc: '45-day identification and 180-day close deadlines.' },
];

const faqs = [
  {
    question: 'Is Myrtle Beach a good real estate investment market in 2026?',
    answer:
      'Myrtle Beach remains one of the strongest short-term rental markets in the Southeast. Year-round tourism driven by 14 million annual visitors supports high vacation rental occupancy, and the Horry County population has been among the fastest-growing in the US for a decade. Long-term rental demand is also rising with workforce migration. The market does carry concentration risk — STR policy changes at the municipal level and hurricane insurance costs are the two variables investors should watch most closely.',
  },
  {
    question: 'Can you do short-term rentals everywhere in Myrtle Beach?',
    answer:
      'No. Short-term rental regulations vary dramatically by municipality. The City of Myrtle Beach, North Myrtle Beach, Surfside Beach, Pawleys Island, and unincorporated Horry County each have distinct rules covering permits, minimum rental periods, parking requirements, and zoning. Our STR Regulations Guide covers every jurisdiction in detail — always verify the specific address before closing.',
  },
  {
    question: 'What is a DSCR loan and when should I use one?',
    answer:
      'A DSCR (Debt-Service Coverage Ratio) loan qualifies an investment property based on the rental income the property generates rather than your personal income. DSCR loans are typically used for LLC purchases, portfolio expansion beyond conventional limits, and scenarios where tax returns make traditional qualification difficult. Minimum DSCR is usually 1.00–1.25 depending on lender. Use our DSCR Calculator to run the numbers before applying.',
  },
  {
    question: 'How does Chapter 3 Realty work with BrickWood Mortgage?',
    answer:
      'Chapter 3 Realty and BrickWood Mortgage (NMLS #189497) operate as affiliated businesses under common ownership, which is disclosed through a RESPA Affiliated Business Arrangement. The practical benefit for investors is a single coordinated transaction — mortgage pre-approval, DSCR underwriting, and real estate representation handled by one team with shared data. You are never required to use BrickWood and can choose any lender.',
  },
  {
    question: 'What is the minimum investment to buy a Myrtle Beach condo?',
    answer:
      'Entry-level oceanfront studio condos in Myrtle Beach typically start around $150,000–$200,000 as of early 2026, meaning roughly $30,000–$50,000 cash-in on a conventional 20–25% down investment loan, plus closing costs and reserves. Condo-hotels with established STR programs run higher. Long-term rental purchases in Conway or Little River can start in the $120,000s. Your exact cash requirement depends on loan program, reserves, and insurance — we build a full capital stack for every buyer.',
  },
];

export default function InvestHubPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'Investor Hub', href: '/invest' }]} />
      <FAQSchema items={faqs} />

      {/* Hero */}
      <section className="bg-ivory-50 bg-grid py-20 md:py-28 border-b border-navy-900/10">
        <div className="container-wide">
          <div className="eyebrow mb-6">Investor Hub</div>
          <h1 className="font-serif text-display-lg mb-8 max-w-4xl leading-[1]">
            The Myrtle Beach real estate investor's{' '}
            <span className="italic text-brass-600">research library.</span>
          </h1>
          <p className="text-xl md:text-2xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            Every submarket, every condo building, every STR regulation, every calculator —
            organized for the investor who underwrites deals for a living.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/tools" className="btn-primary">Open the Grand Investor Tool</Link>
            <Link href="#submarkets" className="btn-secondary">Explore Submarkets</Link>
            <Link href="/invest/market-report" className="btn-secondary">Latest Market Report</Link>
          </div>
        </div>
      </section>

      {/* Why Myrtle Beach */}
      <section className="bg-ivory-100 py-20">
        <div className="container-wide grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="eyebrow mb-4">01 — Market Thesis</div>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Why Myrtle Beach.
            </h2>
          </div>
          <div className="md:col-span-8 prose-editorial">
            <p>
              The Grand Strand is one of the few remaining US markets combining{' '}
              <strong>high-velocity tourism</strong> (14 million+ annual visitors), above-average
              population growth (Horry County consistently ranks in the top 20 fastest-growing US
              counties), and <strong>relative affordability</strong> compared to competing coastal
              markets like Destin or 30A.
            </p>
            <p>
              For investors, that translates into three distinct plays: oceanfront STRs on
              Ocean Boulevard, mid-market family STRs in North Myrtle Beach and Surfside, and
              long-term rental cash flow in Conway and Little River where workforce housing demand
              runs well ahead of supply.
            </p>
            <p>
              What's missing from most brokerages? <strong>The data layer.</strong> Myrtle Beach
              STR returns vary by <em>individual building</em>, not just by zip code. A unit in one
              oceanfront tower can generate 40% more annual revenue than the building three doors
              down — driven by HOA rules, on-site amenities, and rental program history. That's
              what we publish here.
            </p>
          </div>
        </div>
      </section>

      {/* Submarkets */}
      <section id="submarkets" className="bg-ivory-50 py-24">
        <div className="container-wide">
          <div className="flex items-baseline justify-between mb-12">
            <div>
              <div className="eyebrow mb-4">02 — Submarkets</div>
              <h2 className="font-serif text-display-md">Eight submarkets. Eight theses.</h2>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-navy-900/15">
            {submarkets.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="bg-ivory-50 p-8 hover:bg-ivory-100 transition-colors group min-h-[200px] flex flex-col"
              >
                <h3 className="font-serif text-2xl text-navy-900 mb-3">{s.name}</h3>
                <p className="text-sm text-navy-900/70 leading-relaxed flex-1">{s.blurb}</p>
                <div className="mt-4 text-brass-600 text-sm uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  Research →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Grand Investor Tool */}
      <section className="bg-navy-900 text-ivory-50 py-24 bg-grain">
        <div className="container-wide">
          <div className="grid md:grid-cols-12 gap-10 mb-16">
            <div className="md:col-span-6">
              <div className="eyebrow text-brass-400 mb-4">03 — The Grand Investor Tool</div>
              <h2 className="font-serif text-display-md mb-6 leading-[1.05]">
                Calculators you'd actually use on a deal.
              </h2>
            </div>
            <div className="md:col-span-6">
              <p className="text-ivory-50/75 text-lg leading-relaxed">
                Every calculator is built from the same logic we use to underwrite our own deals.
                Powered by live AirROI rental data and AirDNA research — not static averages.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-ivory-50/10">
            {calculators.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="bg-navy-900 hover:bg-navy-800 transition-colors p-8 group"
              >
                <h3 className="font-serif text-2xl mb-3 group-hover:text-brass-400 transition-colors">
                  {c.name}
                </h3>
                <p className="text-ivory-50/60 text-sm leading-relaxed">{c.desc}</p>
                <div className="mt-6 text-brass-400 text-sm uppercase tracking-wider">Open →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Content pillars */}
      <section className="bg-ivory-100 py-24">
        <div className="container-wide grid md:grid-cols-3 gap-8">
          <Link
            href="/invest/buildings"
            className="group bg-ivory-50 p-10 border border-navy-900/10 hover:border-navy-900/30 transition-colors flex flex-col min-h-[280px]"
          >
            <div className="eyebrow mb-4">Building-by-Building</div>
            <h3 className="font-serif text-3xl mb-4 leading-tight">
              Condo analysis library
            </h3>
            <p className="text-navy-900/70 flex-1">
              Independent ROI breakdowns for the 80+ most-traded oceanfront buildings. HOA
              posture, STR status, historic occupancy, net yield.
            </p>
            <div className="mt-6 text-brass-600 text-sm uppercase tracking-wider group-hover:translate-x-1 transition-transform">
              Browse buildings →
            </div>
          </Link>

          <Link
            href="/invest/str-regulations"
            className="group bg-ivory-50 p-10 border border-navy-900/10 hover:border-navy-900/30 transition-colors flex flex-col min-h-[280px]"
          >
            <div className="eyebrow mb-4">Compliance</div>
            <h3 className="font-serif text-3xl mb-4 leading-tight">
              STR regulations guide
            </h3>
            <p className="text-navy-900/70 flex-1">
              Every Grand Strand municipality's short-term rental rules — permits, minimums,
              parking, zoning. Updated whenever ordinances change.
            </p>
            <div className="mt-6 text-brass-600 text-sm uppercase tracking-wider group-hover:translate-x-1 transition-transform">
              Open the guide →
            </div>
          </Link>

          <Link
            href="/invest/market-report"
            className="group bg-ivory-50 p-10 border border-navy-900/10 hover:border-navy-900/30 transition-colors flex flex-col min-h-[280px]"
          >
            <div className="eyebrow mb-4">Monthly Research</div>
            <h3 className="font-serif text-3xl mb-4 leading-tight">
              Market report
            </h3>
            <p className="text-navy-900/70 flex-1">
              Original monthly Myrtle Beach STR and investor market data — median nightly rates,
              occupancy trends, inventory, DSCR benchmarks.
            </p>
            <div className="mt-6 text-brass-600 text-sm uppercase tracking-wider group-hover:translate-x-1 transition-transform">
              Read current issue →
            </div>
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ivory-50 py-24">
        <div className="container-wide max-w-4xl">
          <div className="eyebrow mb-4">Frequently Asked</div>
          <h2 className="font-serif text-display-md mb-12">Investor questions, answered.</h2>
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

      {/* CTA */}
      <section className="bg-navy-900 text-ivory-50 py-20">
        <div className="container-wide text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-display-md mb-6">Send us a deal.</h2>
          <p className="text-ivory-50/75 text-lg mb-8">
            Address, asking price, and what you're trying to accomplish. We return full
            underwriting — comps, rent estimate, DSCR scenario — in 24 hours.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-brass">Request Analysis</Link>
            <Link href="/tools" className="btn-secondary !text-ivory-50 !border-ivory-50 hover:!bg-ivory-50 hover:!text-navy-900">
              Run the Numbers Yourself
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
