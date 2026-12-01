import type { Metadata } from 'next';

import { PageHeader } from '@/components/ui/PageHeader';

export const metadata: Metadata = { title: 'Transfers' };

export default function TransfersPage() {
  return <PageHeader title="Transfers" />;
}
