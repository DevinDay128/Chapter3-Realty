import Link from 'next/link';
import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';
import { FAQSchema } from '@/components/schema/faq-schema';

export const metadata: Metadata = {
  title: 'Sell Your Myrtle Beach Home | Listing Services',
  description:
    'Myrtle Beach listing representation with data-backed pricing strategy. Home valuation, pre-listing prep, and marketing built on real comparables — not guesswork.',
  alternates: { canonical: '/sellers' },
};

const faqs = [
  {
    question: 'What is my Myrtle Beach home worth?',
    answer:
      'Home value depends on specific comparable sales in your neighborhood, condition, recent improvements, and current market absorption rate. Online estimators (Zestimate, Redfin Estimate) are rough starting points but frequently miss by 10-15% in the Myrtle Beach market due to condo-specific variables and STR rental program effects. Request a free home valuation from us for a comp-based figure.',
  },
  {
    question: 'How long does it take to sell a home in Myrtle Beach?',
    answer:
      'Median days on market in the Grand Strand typically runs 45-90 days depending on property type, price point, and season. Properly priced single-family homes under $500K move fastest; luxury and condo-hotel units often take longer. Pricing strategy in the first 30 days determines most of the outcome.',
  },
  {
    question: 'Should I list my STR as an investment property or primary home?',
    answer:
      'Investment properties with documented short-term rental income can command a premium with investor buyers — sometimes enough to justify marketing specifically to that audience. We analyze each listing on a case-by-case basis: if STR income is strong and documented, we market to investors; if presentation is better suited to end-user buyers, we market there.',
  },
  {
    question: 'What costs come out of my sale proceeds?',
    answer:
      'Typical seller costs in South Carolina include real estate commission, SC deed stamp tax (~$3.70 per $1,000 of sale price), attorney fees, any seller-paid closing costs you agree to cover, prorated property taxes and HOA, and loan payoff. We provide a net sheet estimate during the listing consultation so you know the bottom-line number before signing anything.',
  },
];

const steps = [
  { n: '01', t: 'Valuation & walkthrough', d: 'We pull full comp data and walk the property. You get a pricing range, not a single number — and the reasoning behind it.' },
  { n: '02', t: 'Pre-listing prep', d: 'We flag what to fix, what to leave alone, and which improvements actually return value in your price band. Most homes sell better after modest prep; some sell better as-is.' },
  { n: '03', t: 'Marketing', d: 'Professional photos, drone where relevant, MLS syndication, investor-targeted placement if STR-suitable, and social distribution. Not stock language.' },
  { n: '04', t: 'Showings & feedback', d: 'Showing schedule managed centrally. You get a weekly report covering showings, online views, and specific feedback from buyer agents.' },
  { n: '05', t: 'Offer review', d: 'We review every offer against its true strength — price is one factor among six. Financing quality, contingencies, and closing date often matter more than the headline.' },
  { n: '06', t: 'Close', d: 'Attorney-managed closing per SC law. We coordinate appraisal, repairs, and final walkthrough. You sign; you get wired.' },
];

export default function SellersPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'Sellers', href: '/sellers' }]} />
      <FAQSchema items={faqs} />

      <section className="bg-ivory-50 bg-grid py-20 md:py-24 border-b border-navy-900/10">
        <div className="container-wide">
          <div className="eyebrow mb-6">For Sellers</div>
          <h1 className="font-serif text-display-lg leading-[1] mb-8 max-w-4xl">
            Price it right.
            <br />
            <span className="italic text-brass-600">List it once.</span>
          </h1>
          <p className="text-xl md:text-2xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            Real pricing strategy grounded in comparable sales data — not a listing deck with
            stock photos and a made-up number.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/sellers/valuation" className="btn-primary">Request Home Valuation</Link>
            <Link href="/contact" className="btn-secondary">Schedule a Consultation</Link>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-24">
        <div className="container-wide grid md:grid-cols-12 gap-16">
          <div className="md:col-span-4">
            <div className="eyebrow mb-4">How we sell</div>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Our listing process.
            </h2>
          </div>
          <ol className="md:col-span-8 space-y-10">
            {steps.map((s) => (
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

      <section className="bg-ivory-50 py-20">
        <div className="container-wide max-w-4xl">
          <div className="eyebrow mb-4">Frequently Asked</div>
          <h2 className="font-serif text-display-md mb-12">Seller questions.</h2>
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
          <h2 className="font-serif text-display-md mb-6">What's your home worth?</h2>
          <p className="text-ivory-50/75 text-lg mb-8">
            We'll run full comparable sales, factor in your home's specifics, and return a
            pricing range with the reasoning — not an automated estimate.
          </p>
          <Link href="/sellers/valuation" className="btn-brass">Request Valuation →</Link>
        </div>
      </section>
    </>
  );
}
