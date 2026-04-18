import type { Metadata } from 'next';
import { ToolPlaceholder } from '@/components/tools/tool-placeholder';

export const metadata: Metadata = {
  title: 'Cash-on-Cash Return Calculator',
  description: 'Annual pre-tax cash flow divided by total cash invested.',
  alternates: { canonical: '/tools/cash-on-cash' },
};

export default function Page() {
  return (
    <ToolPlaceholder
      name="Cash-on-Cash Return"
      slug="cash-on-cash"
      description="Annual pre-tax cash flow over total cash invested."
    />
  );
}
