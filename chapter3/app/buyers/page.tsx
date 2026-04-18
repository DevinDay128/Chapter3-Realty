import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';
import { FAQSchema } from '@/components/schema/faq-schema';

export const metadata: Metadata = {
  title: 'Myrtle Beach Home Buyers — Buyer Representation',
  description:
    'Buyer representation for Myrtle Beach, North Myrtle Beach, and the full Grand Strand. Relocation, new construction, condo purchases, and first-time homebuyers.',
  alternates: { canonical: '/buyers' },
};

const services = [
  {
    title: 'First-Time Homebuyers',
    desc: 'Step-by-step guidance from pre-approval through closing. Down payment assistance programs, credit positioning, and the honest version of what to expect.',
    href: '/buyers/first-time',
  },
  {
    title: 'Relocating to Myrtle Beach',
    desc: 'Out-of-state buyer specialists. Virtual tours, neighborhood briefings, and a full relocation playbook covering schools, insurance, and utilities.',
    href: '/buyers/relocation',
  },
  {
    title: 'New Construction',
    desc: 'Representation inside builder communities — yes, you still need your own agent. We negotiate upgrades, lot premiums, and closing cost concessions.',
    href: '/buyers/new-construction',
  },
  {
    title: 'Condo Purchases',
    desc: 'Condo-specific due diligence — HOA financial review, reserve studies, insurance posture, STR program status, and special assessment history.',
    href: '/buyers/condos',
  },
];

const faqs = [
  {
    question: 'Do I need a buyer\'s agent if I\'m buying new construction?',
    answer:
      'Yes. New construction sales representatives work for the builder, not for you. Having your own buyer\'s agent costs you nothing extra — the builder pays the commission regardless — and we negotiate upgrades, lot premiums, and closing cost credits that you would otherwise leave on the table.',
  },
  {
    question: 'How long does it take to buy a home in Myrtle Beach?',
    answer:
      'Typical timeline from offer acceptance to closing is 30–45 days for financed purchases. Cash transactions can close in 2–3 weeks. The shopping phase varies widely — first-time buyers often spend 4–8 weeks touring before writing an offer; investors sometimes underwrite and offer the same day.',
  },
  {
    question: 'What are typical closing costs for Myrtle Beach buyers?',
    answer:
      'Buyer closing costs in South Carolina typically run 2–4% of the purchase price, covering lender fees, title insurance, attorney fees (SC requires an attorney to close), prepaid taxes and insurance, and first-year insurance premiums. Condos add HOA transfer and capital contribution fees. Investment properties carry higher lender fees than owner-occupied purchases.',
  },
];

export default function BuyersPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'Buyers', href: '/buyers' }]} />
      <FAQSchema items={faqs} />

      <section className="bg-ivory-50 bg-grid py-20 md:py-24 border-b border-navy-900/10">
        <div className="container-wide">
          <div className="eyebrow mb-6">For Buyers</div>
          <h1 className="font-serif text-display-lg leading-[1] mb-8 max-w-4xl">
            A coastal move,
            <br />
            <span className="italic text-brass-600">done carefully.</span>
          </h1>
          <p className="text-xl md:text-2xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            Relocation, new construction, condo buying, and first-time homebuyers.
            Same investor-grade data work, applied to the house you're going to live in.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">Start Your Search</Link>
            <a href={siteConfig.cinc.searchUrl} className="btn-secondary">Browse Active Listings</a>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-24">
        <div className="container-wide">
          <div className="eyebrow mb-4">Services</div>
          <h2 className="font-serif text-display-md mb-12 max-w-2xl">
            Buyer representation, four ways.
          </h2>
          <div className="grid md:grid-cols-2 gap-px bg-navy-900/15">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-ivory-100 p-10 min-h-[220px] flex flex-col"
              >
                <h3 className="font-serif text-2xl mb-4">{s.title}</h3>
                <p className="text-navy-900/75 leading-relaxed flex-1">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory-50 py-24">
        <div className="container-wide grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4">
            <div className="eyebrow mb-4">How we work</div>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Our buyer process.
            </h2>
          </div>
          <ol className="md:col-span-8 space-y-10">
            {[
              { n: '01', t: 'Pre-approval first', d: 'We introduce you to BrickWood Mortgage or your preferred lender before touring. Knowing your exact budget is how you stop wasting weekends.' },
              { n: '02', t: 'Criteria and tour plan', d: 'We build your must-have list and map it to active inventory. Shared saved search in CINC so you see the same listings we see.' },
              { n: '03', t: 'Offer strategy', d: 'We look at recent comparable sales, days on market, and seller motivation before deciding what to offer. Not a formula — a judgment.' },
              { n: '04', t: 'Due diligence', d: 'Home inspection, HOA documents if applicable, insurance quotes, and any property-specific research. This is where most bad deals get stopped.' },
              { n: '05', t: 'Close and handoff', d: 'Attorney-managed closing per SC law. We coordinate utility transfers, insurance binders, and handoff documents. You get keys.' },
            ].map((s) => (
              <li key={s.n} className="flex gap-6">
                <div className="font-serif text-3xl text-brass-500 pt-1">{s.n}</div>
                <div>
                  <h3 className="font-serif text-2xl mb-2">{s.t}</h3>
                  <p className="text-navy-900/75 leading-relaxed">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide max-w-4xl">
          <div className="eyebrow mb-4">Frequently Asked</div>
          <h2 className="font-serif text-display-md mb-12">Buyer questions.</h2>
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
          <h2 className="font-serif text-display-md mb-6">Ready to start looking?</h2>
          <p className="text-ivory-50/75 text-lg mb-8">
            Tell us what you're looking for. We'll build your tour list and schedule
            showings — no forms, no generic drip email.
          </p>
          <Link href="/contact" className="btn-brass">Start the Conversation →</Link>
        </div>
      </section>
    </>
  );
}
