import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkHtml from 'remark-html';
import remarkGfm from 'remark-gfm';
import readingTime from 'reading-time';

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

export interface Post {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  dateModified?: string;
  author: string;
  readTime: string;
  content: string;
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx?$/, ''));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const mdPath = path.join(BLOG_DIR, `${slug}.md`);
  const mdxPath = path.join(BLOG_DIR, `${slug}.mdx`);
  const file = fs.existsSync(mdPath) ? mdPath : fs.existsSync(mdxPath) ? mdxPath : null;
  if (!file) return null;

  const raw = fs.readFileSync(file, 'utf8');
  const { data, content } = matter(raw);
  const processed = await remark().use(remarkGfm).use(remarkHtml).process(content);
  return {
    slug,
    title: data.title || slug,
    description: data.description || '',
    category: data.category || 'Journal',
    date: data.date || new Date().toISOString(),
    dateModified: data.dateModified,
    author: data.author || 'Chapter 3 Realty',
    readTime: readingTime(content).text,
    content: processed.toString(),
  };
}

export async function getAllPosts(): Promise<Post[]> {
  const slugs = getAllPostSlugs();
  const posts = await Promise.all(slugs.map((s) => getPostBySlug(s)));
  return posts
    .filter((p): p is Post => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export const CATEGORIES = [
  'Market Updates',
  'Investor Guides',
  'Buyer Guides',
  'Seller Guides',
  'Building Spotlights',
  'STR Regulations',
  'Financing',
] as const;
