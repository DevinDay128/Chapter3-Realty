import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'Our Team',
  description: 'Meet the agents and leadership at Chapter 3 Realty in Myrtle Beach, SC.',
  alternates: { canonical: '/about/team' },
};

const team = [
  {
    name: siteConfig.licensing.founder,
    role: 'Founder',
    specialties: 'Investment properties, DSCR financing, strategic oversight',
    licenseNote: `NMLS #${siteConfig.affiliations.brickwood.nmls} (BrickWood Mortgage) · SC Real Estate License #TBD`,
  },
  {
    name: siteConfig.licensing.brokerInCharge,
    role: 'Broker-in-Charge',
    specialties: 'Buyer and seller representation, new construction, condo specialists',
    licenseNote: 'SC Broker-in-Charge License #TBD',
  },
];

export default function TeamPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'About', href: '/about' },
          { name: 'Team', href: '/about/team' },
        ]}
      />

      <section className="bg-ivory-50 bg-grid py-20 border-b border-navy-900/10">
        <div className="container-wide">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/about" className="hover:text-navy-900">About</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>Team</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1] mb-6">Our Team</h1>
          <p className="text-xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            Small by design. Every client works directly with a senior member of the team.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-px bg-navy-900/15">
            {team.map((p) => (
              <div key={p.name} className="bg-ivory-100 p-10">
                <div className="aspect-[4/5] max-w-xs bg-navy-900/10 mb-6 grid place-items-center">
                  <span className="font-serif text-6xl text-navy-900/30">
                    {p.name.split(' ').map((w) => w[0]).join('')}
                  </span>
                </div>
                <h2 className="font-serif text-3xl mb-2">{p.name}</h2>
                <div className="eyebrow mb-4">{p.role}</div>
                <p className="text-navy-900/75 mb-4 leading-relaxed">
                  <strong>Specialties:</strong> {p.specialties}
                </p>
                <p className="text-xs text-navy-900/60 mt-6 pt-6 border-t border-navy-900/10">
                  {p.licenseNote}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-ivory-50 border border-dashed border-navy-900/30 p-10 text-center">
            <div className="eyebrow mb-3">Growing</div>
            <p className="font-serif text-2xl max-w-2xl mx-auto leading-snug mb-6">
              Chapter 3 Realty is hiring agents who care about data and client outcomes. Interested
              in a different brokerage model?
            </p>
            <Link href="/contact" className="btn-primary">Agent Inquiry</Link>
          </div>
        </div>
      </section>
    </>
  );
}
