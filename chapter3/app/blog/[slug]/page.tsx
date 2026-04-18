import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPostBySlug, getAllPostSlugs, getAllPosts } from '@/lib/blog';
import { BreadcrumbSchema } from '@/components/schema/breadcrumb-schema';
import { ArticleSchema } from '@/components/schema/article-schema';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.dateModified,
      authors: [post.author],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  const allPosts = await getAllPosts();
  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Journal', href: '/blog' },
          { name: post.title, href: `/blog/${post.slug}` },
        ]}
      />
      <ArticleSchema
        title={post.title}
        description={post.description}
        slug={post.slug}
        datePublished={post.date}
        dateModified={post.dateModified}
        authorName={post.author}
      />

      <article>
        <header className="bg-ivory-50 bg-grid py-20 md:py-24 border-b border-navy-900/10">
          <div className="container-wide max-w-4xl">
            <nav className="eyebrow mb-6" aria-label="Breadcrumb">
              <Link href="/blog" className="hover:text-navy-900">Journal</Link>
              <span className="mx-2 text-navy-900/40">/</span>
              <span>{post.category}</span>
            </nav>
            <h1 className="font-serif text-display-lg leading-[1] mb-8">{post.title}</h1>
            <p className="text-xl text-navy-900/75 font-serif leading-snug max-w-3xl mb-8">
              {post.description}
            </p>
            <div className="flex items-center gap-6 text-sm text-navy-900/60 pt-6 border-t border-navy-900/15">
              <span>By <strong className="text-navy-900">{post.author}</strong></span>
              <span>·</span>
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </time>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </header>

        <div className="bg-ivory-50 py-20">
          <div className="container-wide max-w-3xl">
            <div
              className="prose-editorial"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-ivory-100 py-20 border-t border-navy-900/10">
          <div className="container-wide">
            <div className="eyebrow mb-6">Keep reading</div>
            <div className="grid md:grid-cols-3 gap-8">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group bg-ivory-50 border border-navy-900/10 hover:border-navy-900/30 transition-colors p-8"
                >
                  <div className="eyebrow mb-4">{p.category}</div>
                  <h3 className="font-serif text-2xl mb-3 leading-tight group-hover:text-brass-600 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-sm text-navy-900/70 leading-relaxed">{p.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
