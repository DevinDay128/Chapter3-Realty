'use client';

import Link from 'next/link';
import { useState } from 'react';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

const nav = [
  { label: 'Invest', href: '/invest' },
  { label: 'Buyers', href: '/buyers' },
  { label: 'Sellers', href: '/sellers' },
  { label: 'Tools', href: '/tools' },
  { label: 'Journal', href: '/blog' },
  { label: 'About', href: '/about' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ivory-50/85 backdrop-blur-md border-b border-navy-900/10">
      <div className="container-wide flex items-center justify-between h-20">
        <Link href="/" className="flex items-baseline gap-3 group">
          <span className="font-serif text-2xl md:text-3xl tracking-tight text-navy-900">
            Chapter<span className="text-brass-500"> 3</span>
          </span>
          <span className="hidden md:inline eyebrow">Myrtle Beach</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-navy-900 hover:text-brass-600 transition-colors uppercase tracking-wide"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={siteConfig.cinc.searchUrl}
            className="hidden md:inline-flex btn-secondary !py-2 !px-4 !text-xs"
          >
            Search Listings
          </a>
          <Link href="/contact" className="hidden md:inline-flex btn-primary !py-2 !px-4 !text-xs">
            Contact
          </Link>
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            className="lg:hidden p-2 -mr-2 text-navy-900"
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {open ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <>
                  <path d="M3 7h18" />
                  <path d="M3 12h18" />
                  <path d="M3 17h18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={cn(
          'lg:hidden overflow-hidden border-t border-navy-900/10 transition-[max-height] duration-300',
          open ? 'max-h-[500px]' : 'max-h-0'
        )}
      >
        <nav className="container-wide py-6 flex flex-col gap-4" aria-label="Mobile">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-lg font-serif text-navy-900 hover:text-brass-600"
            >
              {item.label}
            </Link>
          ))}
          <div className="rule my-2" />
          <a href={siteConfig.cinc.searchUrl} className="btn-secondary justify-start">
            Search Listings
          </a>
          <Link href="/contact" className="btn-primary justify-start" onClick={() => setOpen(false)}>
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
