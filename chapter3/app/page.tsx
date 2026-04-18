import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { FAQSchema } from '@/components/schema/faq-schema';

export const metadata: Metadata = {
  title: `${siteConfig.name} — Myrtle Beach Investor Real Estate`,
  description:
    'The Myrtle Beach brokerage built for investors. DSCR financing, short-term rental ROI analysis, and condo-by-condo data you can actually underwrite.',
  alternates: { canonical: '/' },
};

const pathways = [
  {
    eyebrow: 'For Investors',
    title: 'Underwrite before you tour.',
    blurb:
      'DSCR calculators, live rental data, and building-by-building ROI. Built for the investor who wants numbers, not brochures.',
    href: '/invest',
    cta: 'Enter the Investor Hub',
  },
  {
    eyebrow: 'For Buyers',
    title: 'A coastal move, done carefully.',
    blurb:
      'Relocation, new construction, and condo-buying guidance. We walk you through contract, inspection, and closing without the script.',
    href: '/buyers',
    cta: 'Buyer Resources',
  },
  {
    eyebrow: 'For Sellers',
    title: 'Price it right. List it once.',
    blurb:
      'Real pricing strategy grounded in current market data — not a listing deck with stock imagery. Request your home valuation.',
    href: '/sellers',
    cta: 'Get a Home Valuation',
  },
];

const tools = [
  { name: 'DSCR Calculator', href: '/tools/dscr', note: 'Investment loan qualifier' },
  { name: 'Rent Estimator', href: '/tools/rent-estimator', note: 'Live MLS + AirROI data' },
  { name: 'STR Analysis', href: '/tools/str-roi', note: 'Vacation rental ROI' },
  { name: 'Cap Rate', href: '/tools/cap-rate', note: 'NOI / price' },
  { name: 'Cash-on-Cash', href: '/tools/cash-on-cash', note: 'Cash flow ÷ cash in' },
  { name: 'Break-Even Occupancy', href: '/tools/break-even', note: 'Nightly STR threshold' },
  { name: '1031 Timeline', href: '/tools/1031-timeline', note: 'ID + close deadlines' },
  { name: 'Top Condos', href: '/invest/top-condos', note: 'Ranked by rental income' },
];

const featured = [
  {
    kind: 'Market Report',
    title: 'Myrtle Beach STR Market Report — Q2 2026',
    href: '/invest/market-report',
    date: 'Updated monthly',
  },
  {
    kind: 'Building Analysis',
    title: 'Bay Watch Resort — Oceanfront ROI Breakdown',
    href: '/invest/buildings/bay-watch-resort',
    date: 'Updated quarterly',
  },
  {
    kind: 'Regulations',
    title: 'Short-Term Rental Rules by Municipality',
    href: '/invest/str-regulations',
    date: 'Updated as laws change',
  },
];

const faqs = [
  {
    question: 'What makes Chapter 3 Realty different from other Myrtle Beach brokerages?',
    answer:
      'Chapter 3 Realty is the only Myrtle Beach brokerage built specifically around the investor buyer. We publish DSCR calculators, rent estimators, STR ROI tools, and building-by-building analyses — plus we work alongside BrickWood Mortgage for investment financing, making us a true one-stop shop for investment real estate in Horry and Georgetown counties.',
  },
  {
    question: 'Do you represent traditional buyers and sellers too?',
    answer:
      'Yes. Chapter 3 Realty is a full-service residential brokerage serving Myrtle Beach, North Myrtle Beach, Surfside Beach, Murrells Inlet, Pawleys Island, Little River, Conway, and surrounding areas. Our investor positioning means our traditional clients benefit from sharper data and stronger pricing analysis than they would get at a typical brokerage.',
  },
  {
    question: 'How does the BrickWood Mortgage relationship work?',
    answer:
      'Chapter 3 Realty and BrickWood Mortgage (NMLS #189497) share common ownership, which creates a RESPA-disclosed Affiliated Business Arrangement. You are never required to use BrickWood. The benefit of using both is a coordinated transaction — one team handling both sides of your purchase with shared data and a single point of contact.',
  },
  {
    question: 'Where do I search for active listings?',
    answer: `Active MLS property listings are on our search portal at ${siteConfig.cinc.searchUrl}. The main Chapter 3 Realty site publishes investor research, market reports, calculators, and educational content — it is not an IDX property search by design.`,
  },
];

export default function HomePage() {
  return (
    <>
      <FAQSchema items={faqs} />

      {/* Hero */}
      <section className="relative bg-ivory-50 bg-grid overflow-hidden">
        <div className="container-wide pt-24 pb-28 md:pt-32 md:pb-36 relative">
          <div className="max-w-4xl">
            <div className="eyebrow mb-6">
              Chapter 3 Realty · Myrtle Beach, South Carolina
            </div>
            <h1 className="font-serif text-display-xl text-navy-900 mb-10">
              Myrtle Beach real estate,
              <br />
              <span className="italic text-brass-600">written for investors.</span>
            </h1>
            <p className="text-xl md:text-2xl text-navy-900/75 leading-snug max-w-2xl mb-10 font-serif">
              The only Grand Strand brokerage publishing DSCR calculators, live rent data, and
              condo-by-condo ROI research. Underwrite before you tour.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/invest" className="btn-primary">
                Enter the Investor Hub →
              </Link>
              <Link href="/tools" className="btn-secondary">
                Open the Grand Investor Tool
              </Link>
            </div>
          </div>

          {/* Stat strip */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 border-t border-navy-900/15">
            <Stat kpi="8" label="Submarkets covered" />
            <Stat kpi="80+" label="Condo buildings analyzed" />
            <Stat kpi="Live" label="AirROI rental data" />
            <Stat kpi="1:1" label="BrickWood Mortgage pairing" />
          </div>
        </div>
      </section>

      {/* Three pathways */}
      <section className="bg-ivory-100 py-24">
        <div className="container-wide">
          <div className="flex items-baseline justify-between mb-12">
            <h2 className="font-serif text-display-md max-w-2xl">
              Three doors. Pick the one that fits.
            </h2>
            <div className="hidden md:block eyebrow">01 — Pathways</div>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-navy-900/15">
            {pathways.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group bg-ivory-100 p-10 hover:bg-ivory-50 transition-colors flex flex-col min-h-[340px]"
              >
                <div className="eyebrow mb-6">{p.eyebrow}</div>
                <h3 className="font-serif text-3xl text-navy-900 mb-5 leading-tight">{p.title}</h3>
                <p className="text-navy-900/70 mb-8 leading-relaxed">{p.blurb}</p>
                <div className="mt-auto text-sm font-medium tracking-wide uppercase text-brass-600 group-hover:text-brass-500 inline-flex items-center gap-2">
                  {p.cta}
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Grand Investor Tool preview */}
      <section className="bg-navy-900 text-ivory-50 py-28 relative bg-grain">
        <div className="container-wide relative">
          <div className="grid md:grid-cols-12 gap-12 items-end mb-16">
            <div className="md:col-span-7">
              <div className="eyebrow text-brass-400 mb-5">02 — The Grand Investor Tool</div>
              <h2 className="font-serif text-display-lg leading-[1] mb-6">
                Eight calculators. One dashboard. Zero guesswork.
              </h2>
              <p className="text-ivory-50/75 text-lg max-w-xl leading-relaxed">
                Most brokerages give you listings. We give you the research stack we use ourselves
                before writing an offer — DSCR qualification, rent estimation, STR revenue modeling,
                and condo rankings built on live AirROI data.
              </p>
            </div>
            <div className="md:col-span-5">
              <Link href="/tools" className="btn-brass">
                Open the full tool →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-ivory-50/10">
            {tools.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="bg-navy-900 hover:bg-navy-800 transition-colors p-6 group"
              >
                <div className="font-serif text-xl text-ivory-50 mb-2 leading-tight">{t.name}</div>
                <div className="text-xs text-ivory-50/50 uppercase tracking-wider">{t.note}</div>
                <div className="mt-6 text-brass-400 text-sm group-hover:translate-x-1 transition-transform inline-block">
                  →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="bg-ivory-50 py-24 border-y border-navy-900/10">
        <div className="container-wide">
          <div className="eyebrow mb-4">03 — Credibility</div>
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="font-serif text-4xl text-navy-900 mb-2">Google</div>
              <div className="text-navy-900/60 text-sm mb-5">Local Service Reviews</div>
              <p className="text-navy-900/75 leading-relaxed">
                Our goal is 150 quality neighborhood-specific reviews — the authority signal that
                outperforms raw volume in local search.
              </p>
            </div>
            <div>
              <div className="font-serif text-4xl text-navy-900 mb-2">BiggerPockets</div>
              <div className="text-navy-900/60 text-sm mb-5">Investor Network</div>
              <p className="text-navy-900/75 leading-relaxed">
                Active presence in the largest real estate investor community, contributing market
                analysis and fielding Myrtle Beach deal questions.
              </p>
            </div>
            <div>
              <div className="font-serif text-4xl text-navy-900 mb-2">BrickWood</div>
              <div className="text-navy-900/60 text-sm mb-5">Mortgage (NMLS #189497)</div>
              <p className="text-navy-900/75 leading-relaxed">
                Affiliated mortgage broker for investment financing — conventional, DSCR, and
                non-QM products under one transaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured content */}
      <section className="bg-ivory-100 py-24">
        <div className="container-wide">
          <div className="flex items-baseline justify-between mb-12">
            <h2 className="font-serif text-display-md max-w-2xl">Recent from the field.</h2>
            <div className="hidden md:block eyebrow">04 — Journal & Research</div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featured.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group bg-ivory-50 p-8 border border-navy-900/10 hover:border-navy-900/30 transition-colors flex flex-col min-h-[260px]"
              >
                <div className="eyebrow mb-5">{item.kind}</div>
                <h3 className="font-serif text-2xl text-navy-900 leading-snug mb-5 group-hover:text-brass-600 transition-colors">
                  {item.title}
                </h3>
                <div className="mt-auto flex items-center justify-between text-xs uppercase tracking-wider text-navy-900/50">
                  <span>{item.date}</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex gap-4">
            <Link href="/blog" className="btn-secondary">
              Read the Journal
            </Link>
            <Link href="/invest/market-report" className="btn-secondary">
              Latest Market Report
            </Link>
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <section className="bg-navy-900 text-ivory-50 py-24">
        <div className="container-wide grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7">
            <div className="eyebrow text-brass-400 mb-4">05 — Talk to a Human</div>
            <h2 className="font-serif text-display-md mb-6">
              Ready to look at a deal?
            </h2>
            <p className="text-ivory-50/75 text-lg max-w-xl leading-relaxed">
              Call, text, or send the address. We'll return underwriting within 24 hours — comps,
              rent estimate, DSCR scenario, and the honest take on whether it's a buy.
            </p>
          </div>
          <div className="md:col-span-5 flex flex-col gap-3">
            <a href={`tel:${siteConfig.contact.phone}`} className="btn-brass justify-between">
              <span>{siteConfig.contact.phoneDisplay}</span>
              <span>→</span>
            </a>
            <Link href="/contact" className="btn-secondary !text-ivory-50 !border-ivory-50 hover:!bg-ivory-50 hover:!text-navy-900 justify-between">
              <span>Request Investment Analysis</span>
              <span>→</span>
            </Link>
            <a href={siteConfig.cinc.searchUrl} className="btn-secondary !text-ivory-50 !border-ivory-50 hover:!bg-ivory-50 hover:!text-navy-900 justify-between">
              <span>Search MLS Listings</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ kpi, label }: { kpi: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-5xl md:text-6xl text-navy-900 mb-2 leading-none">{kpi}</div>
      <div className="text-sm uppercase tracking-wider text-navy-900/60">{label}</div>
    </div>
  );
}
