import type { Metadata } from 'next';

import { AccountsScreen } from '@/components/accounts/AccountsScreen';

export const metadata: Metadata = { title: { absolute: 'Accounts · Ledger' } };

export default function AccountsPage() {
  return <AccountsScreen />;
}
