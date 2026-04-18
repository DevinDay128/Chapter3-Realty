import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'About Chapter 3 Realty',
  description:
    'The story behind Chapter 3 Realty — an investor-focused Myrtle Beach brokerage built around data, affiliated with BrickWood Mortgage, and led by a working loan officer and Broker-in-Charge.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const founder = {
    name: siteConfig.licensing.founder,
    role: 'Founder & Loan Officer — BrickWood Mortgage (NMLS #189497)',
    bio: [
      'Dropped out of college first semester to purchase a lawn care company, then built a mortgage practice in the Myrtle Beach market over roughly a year before launching BrickWood Mortgage.',
      'Chapter 3 Realty is the natural extension — a residential brokerage built around the same principle: investors deserve real data, not sales theater.',
      'Long-standing interests in systems thinking (healthcare, geopolitics, energy) and AI tooling as a competitive moat.',
    ],
  };

  const broker = {
    name: siteConfig.licensing.brokerInCharge,
    role: 'Broker-in-Charge — Chapter 3 Realty',
    bio: [
      'Broker-in-Charge overseeing transactions and agent supervision at Chapter 3 Realty.',
      'Primary producing agent handling buyer and listing representation across the Grand Strand.',
    ],
  };

  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'About', href: '/about' }]} />

      <section className="bg-ivory-50 bg-grid py-20 md:py-28 border-b border-navy-900/10">
        <div className="container-wide">
          <div className="eyebrow mb-6">About Chapter 3 Realty</div>
          <h1 className="font-serif text-display-lg leading-[1] mb-8 max-w-4xl">
            Built for investors.
            <br />
            <span className="italic text-brass-600">Good for everyone else too.</span>
          </h1>
          <p className="text-xl md:text-2xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            A Myrtle Beach residential brokerage led by a working loan officer, paired with a
            mortgage company, and built around the data layer most brokerages don't publish.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-24">
        <div className="container-wide grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4">
            <div className="eyebrow mb-4">The Thesis</div>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">Why we exist.</h2>
          </div>
          <div className="md:col-span-8 prose-editorial">
            <p>
              Most Myrtle Beach brokerages compete on the same things: listing volume, agent count,
              and a vague claim of "local expertise." Fine for a lot of buyers. Not enough for an
              investor underwriting a $400,000 oceanfront condo from another state.
            </p>
            <p>
              Chapter 3 Realty is the brokerage we wanted when we were writing our own offers.
              Building-by-building ROI data. Live rental comps from AirROI and AirDNA. Real STR
              regulatory guidance by municipality. DSCR calculators you can actually underwrite
              with. And a mortgage affiliate in the next office so financing isn't a separate
              adventure.
            </p>
            <p>
              The byproduct of building this for investors is that our traditional buyers and
              sellers get the same rigor. Sharper pricing analysis. Better negotiation leverage.
              Fewer surprises at closing.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ivory-50 py-24">
        <div className="container-wide">
          <div className="eyebrow mb-4">Team</div>
          <h2 className="font-serif text-display-md mb-12">The people behind the letterhead.</h2>

          <div className="grid md:grid-cols-2 gap-px bg-navy-900/15">
            {[founder, broker].map((p) => (
              <div key={p.name} className="bg-ivory-50 p-10 min-h-[320px]">
                <div className="aspect-square w-28 bg-navy-900/10 mb-6 grid place-items-center">
                  <span className="font-serif text-4xl text-navy-900/30">
                    {p.name.split(' ').map((w) => w[0]).join('')}
                  </span>
                </div>
                <h3 className="font-serif text-2xl mb-2">{p.name}</h3>
                <div className="text-sm text-brass-600 uppercase tracking-wider mb-5">{p.role}</div>
                <div className="space-y-3 text-navy-900/75 leading-relaxed">
                  {p.bio.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex gap-3">
            <Link href="/about/team" className="btn-secondary">Full Team Page</Link>
            <Link href="/about/licensing" className="btn-secondary">Licensing & Credentials</Link>
          </div>
        </div>
      </section>

      <section className="bg-navy-900 text-ivory-50 py-24">
        <div className="container-wide grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7">
            <div className="eyebrow text-brass-400 mb-4">Affiliation Disclosure</div>
            <h2 className="font-serif text-display-md mb-6">
              Chapter 3 Realty + BrickWood Mortgage.
            </h2>
            <p className="text-ivory-50/80 text-lg leading-relaxed max-w-xl">
              Chapter 3 Realty and {siteConfig.affiliations.brickwood.name} (NMLS #
              {siteConfig.affiliations.brickwood.nmls}) operate as affiliated businesses under
              common ownership. This is a disclosed RESPA Affiliated Business Arrangement. You are
              never required to use BrickWood — but using both lets us coordinate your transaction
              under one roof.
            </p>
          </div>
          <div className="md:col-span-5 flex flex-col justify-center gap-3">
            <Link href="/legal/afba" className="btn-secondary !text-ivory-50 !border-ivory-50 hover:!bg-ivory-50 hover:!text-navy-900 justify-between">
              <span>Read Full AfBA Disclosure</span>
              <span>→</span>
            </Link>
            <a href={siteConfig.affiliations.brickwood.url} className="btn-brass justify-between">
              <span>Visit BrickWood Mortgage</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
