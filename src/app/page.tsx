import type { Metadata } from 'next';

import { PageHeader } from '@/components/ui/PageHeader';

export const metadata: Metadata = { title: { absolute: 'Accounts · Ledger' } };

export default function AccountsPage() {
  return <PageHeader title="Accounts" />;
}
