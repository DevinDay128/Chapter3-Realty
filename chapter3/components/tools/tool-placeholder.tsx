import Link from 'next/link';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';
import { WebApplicationSchema } from '@/components/schema/webapp-schema';

interface Props {
  name: string;
  slug: string;
  description: string;
  body?: string;
}

export function ToolPlaceholder({ name, slug, description, body }: Props) {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Tools', href: '/tools' },
          { name, href: `/tools/${slug}` },
        ]}
      />
      <WebApplicationSchema name={name} description={description} url={`/tools/${slug}`} />

      <section className="bg-ivory-50 bg-grid py-20 border-b border-navy-900/10">
        <div className="container-wide">
          <nav className="eyebrow mb-6" aria-label="Breadcrumb">
            <Link href="/tools" className="hover:text-navy-900">Tools</Link>
            <span className="mx-2 text-navy-900/40">/</span>
            <span>{name}</span>
          </nav>
          <h1 className="font-serif text-display-lg leading-[1] mb-6">{name}</h1>
          <p className="text-xl text-navy-900/75 max-w-3xl font-serif leading-snug">{description}</p>
        </div>
      </section>

      <section className="bg-ivory-100 py-20">
        <div className="container-wide max-w-3xl">
          <div className="bg-ivory-50 border border-dashed border-navy-900/30 p-10 text-center">
            <div className="eyebrow mb-4">In development</div>
            <p className="font-serif text-2xl leading-snug mb-6">
              {body || 'This calculator is being built as part of the Grand Investor Tool rollout. Request early access or send us a deal to underwrite in the meantime.'}
            </p>
            <div className="flex justify-center gap-3">
              <Link href="/contact" className="btn-primary">Request Early Access</Link>
              <Link href="/tools" className="btn-secondary">Back to Tools</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
