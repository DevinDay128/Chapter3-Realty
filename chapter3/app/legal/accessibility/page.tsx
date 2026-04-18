import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'Accessibility Statement',
  description: 'Chapter 3 Realty accessibility statement and commitment to WCAG standards.',
  alternates: { canonical: '/legal/accessibility' },
};

export default function AccessibilityPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'Accessibility', href: '/legal/accessibility' }]} />

      <section className="bg-ivory-50 bg-grid py-20 border-b border-navy-900/10">
        <div className="container-wide max-w-4xl">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy-900">Home</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>Accessibility</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1]">Accessibility Statement</h1>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide max-w-3xl prose-editorial">
          <p>
            {siteConfig.legalName} is committed to making our website accessible to the widest
            possible audience, including people with disabilities. We strive to conform to the
            Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.
          </p>

          <h2>Our Commitment</h2>
          <ul>
            <li>Accessible navigation with keyboard support</li>
            <li>Sufficient color contrast across the site</li>
            <li>Text alternatives for meaningful images</li>
            <li>Readable font sizes with responsive scaling</li>
            <li>Semantic HTML and ARIA labels where appropriate</li>
          </ul>

          <h2>Known Limitations</h2>
          <p>
            Some third-party embedded content (maps, booking widgets, IDX property search) may
            not meet the same accessibility standards. We are actively working to identify and
            address these gaps.
          </p>

          <h2>Feedback</h2>
          <p>
            If you encounter an accessibility barrier on our site or have suggestions for
            improvement, please contact us. We take this feedback seriously and respond within
            a reasonable timeframe.
          </p>
          <p>
            Email: <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
            <br />
            Phone: <a href={`tel:${siteConfig.contact.phone}`}>{siteConfig.contact.phoneDisplay}</a>
          </p>

          <h2>Fair Housing and Equal Access</h2>
          <p>
            In addition to digital accessibility, {siteConfig.legalName} is committed to the
            principles of the Fair Housing Act. See our{' '}
            <Link href="/legal/fair-housing">Fair Housing Statement</Link> for details.
          </p>
        </div>
      </section>
    </>
  );
}
