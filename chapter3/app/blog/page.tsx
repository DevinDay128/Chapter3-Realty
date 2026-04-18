import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllPosts, CATEGORIES } from '@/lib/blog';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'Chapter 3 Journal — Myrtle Beach Real Estate Research',
  description: 'Myrtle Beach real estate market updates, investor guides, building spotlights, and STR regulation tracking from Chapter 3 Realty.',
  alternates: { canonical: '/blog' },
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'Journal', href: '/blog' }]} />

      <section className="bg-ivory-50 bg-grid py-20 md:py-24 border-b border-navy-900/10">
        <div className="container-wide">
          <div className="eyebrow mb-6">The Journal</div>
          <h1 className="font-serif text-display-lg leading-[1] mb-6 max-w-4xl">
            Research, published.
          </h1>
          <p className="text-xl md:text-2xl text-navy-900/75 max-w-3xl font-serif leading-snug">
            Market analysis, investor guides, and building-level research on the Myrtle Beach
            real estate market.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-12 border-b border-navy-900/10">
        <div className="container-wide">
          <div className="flex flex-wrap gap-2">
            <span className="text-sm px-4 py-2 border border-navy-900 bg-navy-900 text-ivory-50">
              All
            </span>
            {CATEGORIES.map((c) => (
              <span
                key={c}
                className="text-sm px-4 py-2 border border-navy-900/20 text-navy-900/70"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory-50 py-20">
        <div className="container-wide">
          {posts.length === 0 ? (
            <div className="text-center py-16">
              <div className="eyebrow mb-4">Coming Soon</div>
              <p className="font-serif text-3xl max-w-2xl mx-auto leading-snug">
                First posts publishing now. Check back weekly for market updates and investor research.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-ivory-100 border border-navy-900/10 hover:border-navy-900/30 transition-colors p-8 flex flex-col min-h-[280px]"
                >
                  <div className="eyebrow mb-4">{post.category}</div>
                  <h2 className="font-serif text-2xl mb-4 leading-tight group-hover:text-brass-600 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-navy-900/70 text-sm leading-relaxed flex-1">
                    {post.description}
                  </p>
                  <div className="mt-6 pt-4 border-t border-navy-900/10 flex items-center justify-between text-xs text-navy-900/50 uppercase tracking-wider">
                    <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span>{post.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
