import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="bg-ivory-50 bg-grid min-h-[70vh] flex items-center">
      <div className="container-wide text-center max-w-2xl mx-auto py-20">
        <div className="eyebrow mb-6">Error 404</div>
        <h1 className="font-serif text-display-lg leading-[1] mb-6">
          This page hasn't
          <br />
          <span className="italic text-brass-600">been written yet.</span>
        </h1>
        <p className="text-xl text-navy-900/75 mb-10 font-serif leading-snug">
          Either we moved it or it never existed. Start from one of these instead.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Home</Link>
          <Link href="/invest" className="btn-secondary">Investor Hub</Link>
          <Link href="/tools" className="btn-secondary">Tools</Link>
          <Link href="/contact" className="btn-secondary">Contact</Link>
        </div>
      </div>
    </section>
  );
}
