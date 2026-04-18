import type { Metadata } from 'next';
import { ToolPlaceholder } from '@/components/tools/tool-placeholder';

export const metadata: Metadata = {
  title: 'Cap Rate Calculator',
  description: 'Calculate capitalization rate: net operating income divided by purchase price.',
  alternates: { canonical: '/tools/cap-rate' },
};

export default function Page() {
  return (
    <ToolPlaceholder
      name="Cap Rate Calculator"
      slug="cap-rate"
      description="Net operating income divided by purchase price — the investor benchmark."
    />
  );
}
