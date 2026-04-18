import Link from 'next/link';
import type { Metadata } from 'next';
import { DSCRCalculator } from '@/components/tools/dscr-calculator';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';
import { WebApplicationSchema } from '@/components/schema/webapp-schema';
import { FAQSchema } from '@/components/schema/faq-schema';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'DSCR Calculator — Myrtle Beach Investment Property Loans',
  description:
    'Free DSCR (Debt-Service Coverage Ratio) calculator for Myrtle Beach investment properties. Live results for loan qualification, cash flow, and cash-on-cash return.',
  alternates: { canonical: '/tools/dscr' },
};

const faqs = [
  {
    question: 'What is a DSCR loan?',
    answer:
      'A DSCR (Debt-Service Coverage Ratio) loan is an investment property mortgage that qualifies the borrower based on the rental income the property generates rather than the borrower\'s personal income. DSCR loans are popular with investors buying in LLCs, scaling portfolios beyond conventional loan limits, or whose tax returns make traditional income verification difficult.',
  },
  {
    question: 'What DSCR do I need to qualify?',
    answer:
      'Most DSCR lenders require a minimum ratio of 1.00–1.25. A DSCR of 1.00 means rental income exactly covers the PITIA payment (principal, interest, taxes, insurance, HOA, other). A DSCR of 1.25 means rent covers PITIA plus a 25% cushion. Lenders offer better pricing (lower rates, higher LTV) as DSCR increases.',
  },
  {
    question: 'Do short-term rental projections count for DSCR?',
    answer:
      'Some DSCR lenders accept projected short-term rental income (AirDNA, AirROI, or professional forecasts), typically with a discount of 20–30% off projected gross. Others require 12 months of actual STR history. Fewer lenders qualify on long-term market rent when the subject property will be operated as an STR. This is a lender-by-lender variable — contact BrickWood Mortgage for specific options.',
  },
  {
    question: 'How is the DSCR ratio calculated?',
    answer:
      'DSCR = monthly rental income ÷ monthly PITIA (principal + interest + taxes + insurance + HOA + other recurring expenses). If monthly rent is $3,200 and PITIA is $2,500, the DSCR is 1.28.',
  },
];

export default function DSCRPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Tools', href: '/tools' },
          { name: 'DSCR Calculator', href: '/tools/dscr' },
        ]}
      />
      <WebApplicationSchema
        name="DSCR Calculator"
        description="Debt-service coverage ratio calculator for real estate investors."
        url="/tools/dscr"
      />
      <FAQSchema items={faqs} />

      <section className="bg-ivory-50 bg-grid py-16 border-b border-navy-900/10">
        <div className="container-wide">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/tools" className="hover:text-navy-900">Tools</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>DSCR Calculator</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1] mb-6 max-w-4xl">
            DSCR Calculator
          </h1>
          <p className="text-xl md:text-2xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            Debt-Service Coverage Ratio — the metric investment lenders actually qualify on.
            Adjust any input to see live results.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-16">
        <div className="container-wide">
          <DSCRCalculator />
        </div>
      </section>

      <section className="bg-ivory-50 py-20">
        <div className="container-wide max-w-4xl">
          <div className="eyebrow mb-4">How it works</div>
          <h2 className="font-serif text-display-md mb-10">Reading the output.</h2>
          <div className="prose-editorial">
            <p>
              <strong>DSCR ≥ 1.25</strong> — Strong. Qualifies with nearly all DSCR lenders at the
              best available pricing. This is where conservative investors want to be.
            </p>
            <p>
              <strong>DSCR 1.10–1.24</strong> — Acceptable. Qualifies with most DSCR lenders.
              Expect modest rate adjustments vs the strongest tier.
            </p>
            <p>
              <strong>DSCR 1.00–1.09</strong> — Marginal. Some DSCR lenders accept at 1.00; others
              require 1.10+. Pricing is meaningfully worse than the strong tier.
            </p>
            <p>
              <strong>DSCR &lt; 1.00</strong> — Negative. Rental income doesn't cover PITIA. Most
              DSCR lenders will decline. This isn't automatically a bad deal (you may be
              underwriting for appreciation, STR upside, or value-add) — but DSCR financing isn't
              the path.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide max-w-4xl">
          <div className="eyebrow mb-4">Frequently Asked</div>
          <h2 className="font-serif text-display-md mb-10">DSCR questions.</h2>
          <dl className="space-y-8">
            {faqs.map((f) => (
              <div key={f.question} className="border-t border-navy-900/15 pt-8">
                <dt className="font-serif text-2xl mb-4">{f.question}</dt>
                <dd className="text-navy-900/75 leading-relaxed text-lg">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-navy-900 text-ivory-50 py-16">
        <div className="container-wide text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl mb-5">
            Ready to lock this scenario?
          </h2>
          <p className="text-ivory-50/75 mb-8">
            Talk to {siteConfig.affiliations.brickwood.name} (NMLS #
            {siteConfig.affiliations.brickwood.nmls}) about current DSCR loan products and pricing.
          </p>
          <Link href="/contact" className="btn-brass">Start a Pre-Approval →</Link>
        </div>
      </section>
    </>
  );
}
