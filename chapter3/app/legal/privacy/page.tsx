import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Chapter 3 Realty privacy policy — what information we collect, how we use it, and your rights.',
  alternates: { canonical: '/legal/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Privacy Policy', href: '/legal/privacy' },
        ]}
      />

      <section className="bg-ivory-50 bg-grid py-20 border-b border-navy-900/10">
        <div className="container-wide max-w-4xl">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-navy-900">Home</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>Privacy Policy</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1] mb-4">Privacy Policy</h1>
          <p className="text-sm text-navy-900/60">
            Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide max-w-3xl prose-editorial">
          <p>
            This Privacy Policy describes how {siteConfig.legalName} ("Chapter 3 Realty," "we,"
            "us," or "our") collects, uses, and shares information when you use our website,
            services, or interact with us in connection with your real estate transaction.
          </p>

          <h2>Information We Collect</h2>
          <p>We collect information you provide to us, including:</p>
          <ul>
            <li>Contact information (name, email, phone, mailing address)</li>
            <li>Property information (addresses, preferences, valuations)</li>
            <li>Financial information where relevant to a transaction</li>
            <li>Communications with our agents and staff</li>
          </ul>
          <p>We also automatically collect certain information, including:</p>
          <ul>
            <li>IP address, browser type, and device information</li>
            <li>Pages viewed, time on site, and referral source</li>
            <li>Cookie and analytics data</li>
          </ul>

          <h2>How We Use Information</h2>
          <p>We use collected information to:</p>
          <ul>
            <li>Provide real estate brokerage services</li>
            <li>Respond to your inquiries and requests</li>
            <li>Send you information relevant to your interests</li>
            <li>Comply with legal and regulatory obligations</li>
            <li>Improve our website and services</li>
          </ul>

          <h2>Information Sharing</h2>
          <p>
            We do not sell your personal information. We share information only as necessary to
            provide our services, including with:
          </p>
          <ul>
            <li>Our affiliate {siteConfig.affiliations.brickwood.name} (NMLS #{siteConfig.affiliations.brickwood.nmls}) when you request mortgage services</li>
            <li>Service providers (CRM platforms, email, analytics) bound by confidentiality</li>
            <li>Other parties to your transaction (attorneys, inspectors, other brokers) as needed</li>
            <li>Regulators and law enforcement when required by law</li>
          </ul>

          <h2>Cookies and Tracking</h2>
          <p>
            We use cookies and similar technologies for analytics (Google Analytics), advertising,
            and to improve your experience. You can control cookies through your browser settings.
          </p>

          <h2>Your Rights</h2>
          <p>
            Depending on your state of residence, you may have rights to access, correct, delete,
            or opt out of certain uses of your personal information. To exercise these rights,
            contact us at{' '}
            <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
          </p>

          <h2>Children's Privacy</h2>
          <p>
            Our services are not directed to individuals under 18. We do not knowingly collect
            personal information from children.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            We may update this policy from time to time. The "Last updated" date at the top of
            this page reflects the most recent revision.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy? Contact us at{' '}
            <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a> or{' '}
            {siteConfig.contact.phoneDisplay}.
          </p>
        </div>
      </section>
    </>
  );
}
