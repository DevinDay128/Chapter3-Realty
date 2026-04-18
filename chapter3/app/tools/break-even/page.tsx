import type { Metadata } from 'next';
import { ToolPlaceholder } from '@/components/tools/tool-placeholder';

export const metadata: Metadata = {
  title: 'Break-Even Occupancy Calculator',
  description: 'Calculate the short-term rental occupancy required to cover expenses.',
  alternates: { canonical: '/tools/break-even' },
};

export default function Page() {
  return (
    <ToolPlaceholder
      name="Break-Even Occupancy"
      slug="break-even"
      description="The nightly booking percentage required to cover expenses."
    />
  );
}
