import Link from 'next/link';
import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';
import { FAQSchema } from '@/components/schema/faq-schema';

export const metadata: Metadata = {
  title: 'Myrtle Beach Short-Term Rental Regulations Guide',
  description: 'Complete guide to short-term rental regulations by municipality across the Grand Strand — Myrtle Beach, North Myrtle Beach, Surfside, Pawleys, Murrells Inlet, Conway, and unincorporated Horry County.',
  alternates: { canonical: '/invest/str-regulations' },
};

const jurisdictions = [
  {
    name: 'City of Myrtle Beach',
    status: 'Permitted in designated zones',
    keyRules: [
      'STR permit required; annual renewal',
      'Specific zoning overlays control where STRs are allowed',
      'Accommodations tax collection and remittance required',
      'Life-safety inspection requirements for new permits',
    ],
    note: 'Most of the traditional Ocean Boulevard and Kings Highway inventory is STR-eligible. Some residential zones are not — verify every address before offer.',
  },
  {
    name: 'North Myrtle Beach',
    status: 'Permitted in overlay districts',
    keyRules: [
      'STR permit required',
      'Overlay district zoning determines eligibility',
      'Minimum rental period rules apply in some zones',
      'Parking and occupancy limits enforced',
    ],
    note: 'North Myrtle Beach has tightened rules over time. Cherry Grove, Ocean Drive, Crescent Beach, and Windy Hill each have slightly different overlay rules.',
  },
  {
    name: 'Surfside Beach',
    status: 'Permitted with permit',
    keyRules: [
      'Town-issued STR permit required',
      'Minimum rental period rules apply',
      'Occupancy limits based on bedrooms',
      'Accommodations tax collection required',
    ],
    note: 'Smaller inventory, consistent rules. One of the easier municipalities to navigate.',
  },
  {
    name: 'Pawleys Island',
    status: 'Permitted; historic rules apply',
    keyRules: [
      'STR allowed in most zones',
      'Historic district overlays add requirements',
      'Accommodations tax collection required',
    ],
    note: 'Weekly rental culture is well-established. Less operational complexity than nightly-turnover markets.',
  },
  {
    name: 'Murrells Inlet (unincorporated)',
    status: 'Restricted in most residential zones',
    keyRules: [
      'STR not permitted as of right in most residential zones',
      'Commercial zones may allow STR',
      'Verify with Georgetown County or Horry County zoning depending on specific address',
    ],
    note: 'LTR and MTR (mid-term rental) are the cleaner plays in Murrells Inlet. STR requires careful zoning verification.',
  },
  {
    name: 'Horry County (unincorporated)',
    status: 'Varies by zone',
    keyRules: [
      'County-wide STR rules apply to unincorporated areas',
      'Zoning determines eligibility',
      'Accommodations tax remittance required',
    ],
    note: 'Little River, unincorporated areas near Conway, and outlying parcels fall under Horry County rules rather than municipal.',
  },
  {
    name: 'Conway',
    status: 'Restrictive',
    keyRules: [
      'STR is not typically permitted in residential zones',
      'Focus on long-term or mid-term rental strategies',
    ],
    note: 'Conway is a long-term rental market, not an STR market. Student housing near CCU and workforce LTR are the plays here.',
  },
];

const faqs = [
  {
    question: 'Can I do Airbnb anywhere in Myrtle Beach?',
    answer:
      'No. Short-term rental regulations vary dramatically by municipality across the Grand Strand. Each city and unincorporated county area has its own zoning, permitting, and operational rules. Always verify the specific address with the local zoning authority before closing — do not rely on the listing agent\'s representation.',
  },
  {
    question: 'Is my HOA\'s position on STR different from city rules?',
    answer:
      'Yes, and HOA rules can be more restrictive than municipal rules. A unit might be in an STR-permitted zone but sit inside an HOA that prohibits rentals under 30 days. Always obtain and read the HOA declaration, rules, and any recent amendments before assuming STR is possible.',
  },
  {
    question: 'What happens if I operate an STR without a permit?',
    answer:
      'Penalties vary by jurisdiction but typically include fines, permit revocation, and in some cases injunctive relief forcing the unit to stop operating. Some platforms (Airbnb, VRBO) also require local permit numbers on listings — operating unpermitted can trigger platform delisting.',
  },
];

export default function StrRegulationsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Investor Hub', href: '/invest' },
          { name: 'STR Regulations', href: '/invest/str-regulations' },
        ]}
      />
      <FAQSchema items={faqs} />

      <section className="bg-ivory-50 bg-grid py-20 md:py-24 border-b border-navy-900/10">
        <div className="container-wide">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/invest" className="hover:text-navy-900">Investor Hub</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>STR Regulations</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1] mb-8 max-w-4xl">
            Short-term rental rules,
            <br />
            <span className="italic text-brass-600">by municipality.</span>
          </h1>
          <p className="text-xl md:text-2xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            Every Grand Strand jurisdiction's STR status, permitting process, and operational
            constraints. Updated as ordinances change.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-12">
        <div className="container-wide max-w-4xl">
          <div className="bg-brass-500/10 border border-brass-500/30 p-6 text-sm text-navy-900 leading-relaxed">
            <strong>Always verify before you close.</strong> STR regulations change. HOA rules can
            be more restrictive than municipal rules. This guide is a research starting point —
            not a substitute for direct verification with the specific jurisdiction and HOA.
          </div>
        </div>
      </section>

      <section className="bg-ivory-50 py-20">
        <div className="container-wide max-w-4xl space-y-12">
          {jurisdictions.map((j, i) => (
            <div key={j.name} className="border-t border-navy-900/15 pt-10 first:border-t-0 first:pt-0">
              <div className="flex items-start justify-between gap-6 mb-6">
                <div>
                  <div className="eyebrow mb-2">{String(i + 1).padStart(2, '0')} — Jurisdiction</div>
                  <h2 className="font-serif text-3xl md:text-4xl">{j.name}</h2>
                </div>
                <div className="shrink-0 text-sm px-3 py-1 bg-navy-900 text-ivory-50 whitespace-nowrap">
                  {j.status}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div>
                  <div className="eyebrow mb-3">Key Rules</div>
                  <ul className="space-y-2 text-navy-900/85">
                    {j.keyRules.map((r, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="text-brass-500">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="eyebrow mb-3">Operator Note</div>
                  <p className="text-navy-900/75 leading-relaxed">{j.note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide max-w-4xl">
          <div className="eyebrow mb-4">Frequently Asked</div>
          <h2 className="font-serif text-display-md mb-12">STR regulation questions.</h2>
          <dl className="space-y-10">
            {faqs.map((f) => (
              <div key={f.question} className="border-t border-navy-900/15 pt-8">
                <dt className="font-serif text-2xl mb-4">{f.question}</dt>
                <dd className="text-navy-900/75 leading-relaxed text-lg">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-navy-900 text-ivory-50 py-20">
        <div className="container-wide text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-display-md mb-6">Need the STR status on a specific address?</h2>
          <p className="text-ivory-50/75 text-lg mb-8">
            Send us the address. We'll verify zoning, HOA posture, and recent permit activity —
            included in every investor underwrite we run.
          </p>
          <Link href="/contact" className="btn-brass">Verify an Address →</Link>
        </div>
      </section>
    </>
  );
}
