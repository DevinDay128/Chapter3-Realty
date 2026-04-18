'use client';

import { useState } from 'react';

export function ValuationForm() {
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
        body: JSON.stringify({ ...data, source: 'valuation' }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError('Something went wrong. Please call us directly or try again.');
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-ivory-50 border border-navy-900/10 p-10 text-center">
        <div className="eyebrow mb-3 text-brass-600">Received</div>
        <h2 className="font-serif text-3xl mb-4">Valuation request submitted.</h2>
        <p className="text-navy-900/75 leading-relaxed max-w-xl mx-auto">
          We'll pull comparable sales for your property and send the analysis within 24 hours.
          Check your email (including spam) and feel free to call if you'd rather discuss live.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="bg-ivory-50 border border-navy-900/10 p-8 md:p-10 space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Field label="First Name" name="firstName" required />
        <Field label="Last Name" name="lastName" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" required />
      </div>
      <div className="rule" />
      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Property Address" name="address" required className="md:col-span-2" />
        <Field label="City" name="city" required />
        <Field label="Zip" name="zip" required />
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        <Select label="Property Type" name="propertyType" options={['Single-Family', 'Condo', 'Townhome', 'Manufactured', 'Multi-family', 'Land']} required />
        <Field label="Bedrooms" name="beds" type="number" />
        <Field label="Bathrooms" name="baths" type="number" step="0.5" />
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <Select label="Timeline to Sell" name="timeline" options={['Within 30 days', '1–3 months', '3–6 months', '6+ months', 'Just curious']} required />
        <Select label="Currently Rented?" name="rented" options={['Owner-occupied', 'Long-term rental', 'Short-term rental', 'Vacant']} required />
      </div>
      <label className="block">
        <span className="block text-xs uppercase tracking-wider text-navy-900/60 mb-2">
          Anything we should know
        </span>
        <textarea
          name="notes"
          rows={4}
          className="w-full bg-ivory-100 border border-navy-900/15 focus:border-navy-900 focus:outline-none p-3"
        />
      </label>

      <div className="flex items-start gap-3 text-xs text-navy-900/60">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>
          I consent to receive communications from Chapter 3 Realty about my property valuation. I
          understand I can opt out at any time. Message and data rates may apply.
        </span>
      </div>

      {error && <div className="text-red-700 text-sm">{error}</div>}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary disabled:opacity-60"
        >
          {status === 'submitting' ? 'Sending…' : 'Request Valuation →'}
        </button>
        <span className="text-xs text-navy-900/50">Response within 24 hours</span>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
  step,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  step?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className || ''}`}>
      <span className="block text-xs uppercase tracking-wider text-navy-900/60 mb-2">{label}{required && ' *'}</span>
      <input
        type={type}
        name={name}
        required={required}
        step={step}
        className="w-full bg-ivory-100 border border-navy-900/15 focus:border-navy-900 focus:outline-none py-3 px-3 font-serif text-lg"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wider text-navy-900/60 mb-2">{label}{required && ' *'}</span>
      <select
        name={name}
        required={required}
        className="w-full bg-ivory-100 border border-navy-900/15 focus:border-navy-900 focus:outline-none py-3 px-3 font-serif text-lg"
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
