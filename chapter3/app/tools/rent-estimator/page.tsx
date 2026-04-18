import type { Metadata } from 'next';
import { ToolPlaceholder } from '@/components/tools/tool-placeholder';

export const metadata: Metadata = {
  title: 'Rent Estimator — Myrtle Beach Rent Comps',
  description: 'Blended MLS and AirROI rent estimation for Myrtle Beach investment properties.',
  alternates: { canonical: '/tools/rent-estimator' },
};

export default function Page() {
  return (
    <ToolPlaceholder
      name="Rent Estimator"
      slug="rent-estimator"
      description="Long-term rent comps blended with live AirROI short-term rental data."
    />
  );
}
