'use client';

import { useState, useMemo } from 'react';
import { formatCurrency, formatPercent } from '@/lib/utils';

interface DSCRInputs {
  purchasePrice: number;
  downPct: number;
  rate: number;
  termYears: number;
  monthlyRent: number;
  monthlyTaxes: number;
  monthlyInsurance: number;
  monthlyHoa: number;
  monthlyOtherExpenses: number;
}

const DEFAULTS: DSCRInputs = {
  purchasePrice: 350000,
  downPct: 25,
  rate: 7.5,
  termYears: 30,
  monthlyRent: 3200,
  monthlyTaxes: 250,
  monthlyInsurance: 180,
  monthlyHoa: 0,
  monthlyOtherExpenses: 0,
};

function calcPayment(principal: number, ratePct: number, years: number) {
  const r = ratePct / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal / n;
  return (principal * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
}

export function DSCRCalculator() {
  const [inputs, setInputs] = useState<DSCRInputs>(DEFAULTS);

  const update = (key: keyof DSCRInputs, value: number) =>
    setInputs((prev) => ({ ...prev, [key]: value }));

  const result = useMemo(() => {
    const loanAmount = inputs.purchasePrice * (1 - inputs.downPct / 100);
    const monthlyPI = calcPayment(loanAmount, inputs.rate, inputs.termYears);
    const monthlyPITIA =
      monthlyPI +
      inputs.monthlyTaxes +
      inputs.monthlyInsurance +
      inputs.monthlyHoa +
      inputs.monthlyOtherExpenses;
    const dscr = inputs.monthlyRent / monthlyPITIA;
    const monthlyCashFlow = inputs.monthlyRent - monthlyPITIA;
    const annualCashFlow = monthlyCashFlow * 12;
    const cashIn =
      inputs.purchasePrice * (inputs.downPct / 100) + inputs.purchasePrice * 0.03; // ~3% closing
    const cocReturn = (annualCashFlow / cashIn) * 100;

    return {
      loanAmount,
      monthlyPI,
      monthlyPITIA,
      dscr,
      monthlyCashFlow,
      annualCashFlow,
      cashIn,
      cocReturn,
    };
  }, [inputs]);

  const dscrTier =
    result.dscr >= 1.25
      ? { label: 'Strong', color: 'bg-green-700', desc: 'Qualifies with most DSCR lenders at best pricing.' }
      : result.dscr >= 1.1
        ? { label: 'Acceptable', color: 'bg-brass-500', desc: 'Qualifies with most DSCR lenders; expect rate adjustment.' }
        : result.dscr >= 1.0
          ? { label: 'Marginal', color: 'bg-brass-600', desc: 'Some DSCR lenders accept at 1.00; others require 1.10+.' }
          : { label: 'Negative', color: 'bg-red-800', desc: 'Below breakeven — most DSCR lenders will not qualify.' };

  return (
    <div className="grid lg:grid-cols-12 gap-10">
      {/* Inputs */}
      <div className="lg:col-span-7">
        <div className="bg-ivory-50 border border-navy-900/10 p-8 md:p-10">
          <div className="eyebrow mb-2">Property</div>
          <h2 className="font-serif text-2xl mb-8">Deal inputs</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <Input
              label="Purchase Price"
              prefix="$"
              value={inputs.purchasePrice}
              onChange={(v) => update('purchasePrice', v)}
            />
            <Input
              label="Down Payment"
              suffix="%"
              value={inputs.downPct}
              onChange={(v) => update('downPct', v)}
            />
            <Input
              label="Interest Rate"
              suffix="%"
              step={0.125}
              value={inputs.rate}
              onChange={(v) => update('rate', v)}
            />
            <Input
              label="Loan Term"
              suffix="yrs"
              value={inputs.termYears}
              onChange={(v) => update('termYears', v)}
            />
          </div>

          <div className="rule my-10" />

          <div className="eyebrow mb-2">Rent & Expenses</div>
          <h2 className="font-serif text-2xl mb-8">Monthly numbers</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <Input
              label="Monthly Rent"
              prefix="$"
              value={inputs.monthlyRent}
              onChange={(v) => update('monthlyRent', v)}
            />
            <Input
              label="Property Taxes / mo"
              prefix="$"
              value={inputs.monthlyTaxes}
              onChange={(v) => update('monthlyTaxes', v)}
            />
            <Input
              label="Insurance / mo"
              prefix="$"
              value={inputs.monthlyInsurance}
              onChange={(v) => update('monthlyInsurance', v)}
            />
            <Input
              label="HOA / mo"
              prefix="$"
              value={inputs.monthlyHoa}
              onChange={(v) => update('monthlyHoa', v)}
            />
            <Input
              label="Other Expenses / mo"
              prefix="$"
              value={inputs.monthlyOtherExpenses}
              onChange={(v) => update('monthlyOtherExpenses', v)}
            />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-5">
        <div className="bg-navy-900 text-ivory-50 p-8 md:p-10 sticky top-28">
          <div className="eyebrow text-brass-400 mb-2">Result</div>
          <h2 className="font-serif text-2xl mb-8">Underwriting output</h2>

          <div className="mb-8">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-ivory-50/60 text-sm uppercase tracking-wider">DSCR</span>
              <span className={`text-xs px-2 py-1 text-ivory-50 ${dscrTier.color}`}>
                {dscrTier.label}
              </span>
            </div>
            <div className="font-serif text-6xl mb-3">{result.dscr.toFixed(2)}</div>
            <p className="text-ivory-50/60 text-sm leading-relaxed">{dscrTier.desc}</p>
          </div>

          <div className="h-px bg-ivory-50/15 my-6" />

          <dl className="space-y-4 text-sm">
            <Row label="Loan Amount" value={formatCurrency(result.loanAmount)} />
            <Row label="Monthly P&I" value={formatCurrency(result.monthlyPI, 2)} />
            <Row label="Monthly PITIA + HOA" value={formatCurrency(result.monthlyPITIA, 2)} />
            <Row label="Monthly Cash Flow" value={formatCurrency(result.monthlyCashFlow, 2)} emphasize={result.monthlyCashFlow > 0 ? 'positive' : 'negative'} />
            <Row label="Annual Cash Flow" value={formatCurrency(result.annualCashFlow)} />
            <Row label="Est. Cash to Close" value={formatCurrency(result.cashIn)} />
            <Row label="Cash-on-Cash Return" value={formatPercent(result.cocReturn, 2)} />
          </dl>

          <div className="mt-10 space-y-3">
            <a href="/contact" className="btn-brass w-full justify-between">
              <span>Lock This Scenario</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wider text-navy-900/60 mb-2">{label}</span>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-900/50 font-serif">
            {prefix}
          </span>
        )}
        <input
          type="number"
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          className={`w-full bg-ivory-100 border border-navy-900/15 focus:border-navy-900 focus:outline-none py-3 ${
            prefix ? 'pl-7' : 'pl-3'
          } ${suffix ? 'pr-12' : 'pr-3'} font-serif text-xl`}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-900/50 text-sm">
            {suffix}
          </span>
        )}
      </div>
    </label>
  );
}

function Row({
  label,
  value,
  emphasize,
}: {
  label: string;
  value: string;
  emphasize?: 'positive' | 'negative';
}) {
  const color =
    emphasize === 'positive'
      ? 'text-green-400'
      : emphasize === 'negative'
        ? 'text-red-400'
        : 'text-ivory-50';
  return (
    <div className="flex items-baseline justify-between gap-4 py-1">
      <dt className="text-ivory-50/60">{label}</dt>
      <dd className={`font-serif text-lg ${color}`}>{value}</dd>
    </div>
  );
}
