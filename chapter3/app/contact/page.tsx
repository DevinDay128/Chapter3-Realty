import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';
import { ContactForm } from '@/components/contact-form';

export const metadata: Metadata = {
  title: 'Contact Chapter 3 Realty',
  description: `Contact Chapter 3 Realty in Myrtle Beach, SC. Call ${siteConfig.contact.phoneDisplay}, email ${siteConfig.contact.email}, or submit an inquiry for buyer, seller, or investor representation.`,
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'Contact', href: '/contact' }]} />

      <section className="bg-ivory-50 bg-grid py-20 md:py-24 border-b border-navy-900/10">
        <div className="container-wide">
          <div className="eyebrow mb-6">Talk to a human</div>
          <h1 className="font-serif text-display-lg leading-[1] mb-6">
            Let's run your deal.
          </h1>
          <p className="text-xl md:text-2xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            Call, text, or send us the details. Response within 24 hours, usually faster.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="sticky top-28 space-y-8">
              <div>
                <div className="eyebrow mb-3">By Phone</div>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="font-serif text-4xl text-navy-900 hover:text-brass-600 block"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
                <p className="text-sm text-navy-900/60 mt-2">Mon–Fri 9am–6pm · Sat 10am–4pm</p>
              </div>

              <div className="rule" />

              <div>
                <div className="eyebrow mb-3">By Email</div>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-serif text-2xl text-navy-900 hover:text-brass-600 break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </div>

              <div className="rule" />

              <div>
                <div className="eyebrow mb-3">Visit Us</div>
                <address className="not-italic font-serif text-xl text-navy-900 leading-snug">
                  {siteConfig.contact.address.street}<br />
                  {siteConfig.contact.address.city}, {siteConfig.contact.address.state}{' '}
                  {siteConfig.contact.address.zip}
                </address>
                <p className="text-sm text-navy-900/60 mt-2">By appointment</p>
              </div>

              <div className="rule" />

              <div>
                <div className="eyebrow mb-3">Also</div>
                <div className="space-y-2">
                  <Link href="/sellers/valuation" className="block text-navy-900 hover:text-brass-600">
                    → Request a home valuation
                  </Link>
                  <a href={siteConfig.cinc.searchUrl} className="block text-navy-900 hover:text-brass-600">
                    → Browse active MLS listings
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="bg-ivory-50 py-16 border-t border-navy-900/10">
        <div className="container-wide">
          <div className="eyebrow mb-3">Location</div>
          <div className="aspect-[16/7] bg-navy-900/10 grid place-items-center">
            <p className="text-navy-900/50 font-serif text-xl">
              Google Maps embed — add your office address once leased
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
