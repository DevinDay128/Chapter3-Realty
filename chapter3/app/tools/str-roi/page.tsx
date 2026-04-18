import type { Metadata } from 'next';
import { ToolPlaceholder } from '@/components/tools/tool-placeholder';

export const metadata: Metadata = {
  title: 'Vacation Rental ROI Calculator — Myrtle Beach STR Analysis',
  description: 'Full short-term rental pro forma — gross revenue, expenses, cash flow, cap rate.',
  alternates: { canonical: '/tools/str-roi' },
};

export default function Page() {
  return (
    <ToolPlaceholder
      name="STR ROI Analyzer"
      slug="str-roi"
      description="Full vacation rental pro forma built on live AirROI data."
    />
  );
}
