'use client';

import { useState } from 'react';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setError(null);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source: 'contact' }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
      setError('Something went wrong. Please call us directly or try again.');
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-ivory-50 border border-navy-900/10 p-10 text-center">
        <div className="eyebrow mb-3 text-brass-600">Received</div>
        <h2 className="font-serif text-3xl mb-4">Message sent.</h2>
        <p className="text-navy-900/75 leading-relaxed max-w-xl mx-auto">
          We'll be in touch within 24 hours — often faster. If it's time-sensitive, just call us
          directly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="bg-ivory-50 border border-navy-900/10 p-8 md:p-10 space-y-6">
      <div>
        <span className="block text-xs uppercase tracking-wider text-navy-900/60 mb-3">
          I'm interested in *
        </span>
        <div className="grid md:grid-cols-2 gap-2">
          {['Buying a home', 'Selling a home', 'Investment property', 'Home valuation', 'Mortgage pre-approval', 'Something else'].map(
            (option) => (
              <label key={option} className="flex items-center gap-3 p-3 border border-navy-900/15 hover:border-navy-900 cursor-pointer">
                <input type="radio" name="interest" value={option} required />
                <span className="text-sm">{option}</span>
              </label>
            )
          )}
        </div>
      </div>

      <div className="rule" />

      <div className="grid md:grid-cols-2 gap-6">
        <Field label="First Name" name="firstName" required />
        <Field label="Last Name" name="lastName" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" required />
      </div>

      <label className="block">
        <span className="block text-xs uppercase tracking-wider text-navy-900/60 mb-2">
          Tell us what you're trying to accomplish
        </span>
        <textarea
          name="notes"
          rows={5}
          placeholder="Address, price range, timeline, or just the question on your mind."
          className="w-full bg-ivory-100 border border-navy-900/15 focus:border-navy-900 focus:outline-none p-3"
        />
      </label>

      <div className="flex items-start gap-3 text-xs text-navy-900/60">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>
          I consent to receive communications from Chapter 3 Realty. I understand I can opt out at
          any time. Message and data rates may apply. See our{' '}
          <a href="/legal/privacy" className="underline">privacy policy</a>.
        </span>
      </div>

      {error && <div className="text-red-700 text-sm">{error}</div>}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary disabled:opacity-60"
        >
          {status === 'submitting' ? 'Sending…' : 'Send Message →'}
        </button>
      </div>
    </form>
  );
}

function Field({ label, name, type = 'text', required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wider text-navy-900/60 mb-2">
        {label}{required && ' *'}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full bg-ivory-100 border border-navy-900/15 focus:border-navy-900 focus:outline-none py-3 px-3 font-serif text-lg"
      />
    </label>
  );
}
