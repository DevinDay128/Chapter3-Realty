import type { Metadata } from 'next';
import { ToolPlaceholder } from '@/components/tools/tool-placeholder';

export const metadata: Metadata = {
  title: '1031 Exchange Timeline Calculator',
  description: '45-day identification and 180-day close deadline calculator for 1031 exchanges.',
  alternates: { canonical: '/tools/1031-timeline' },
};

export default function Page() {
  return (
    <ToolPlaceholder
      name="1031 Exchange Timeline"
      slug="1031-timeline"
      description="45-day identification and 180-day closing deadlines from sale date."
    />
  );
}
