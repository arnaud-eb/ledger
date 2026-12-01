'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import dynamic from 'next/dynamic';
import { useRef } from 'react';

import { AccountsList } from '@/components/accounts/AccountsList';
import { AccountsTable, accountsTableColumns } from '@/components/accounts/AccountsTable';
import { ErrorIcon } from '@/components/ui/icons/ErrorIcon';
import { PlusIcon } from '@/components/ui/icons/PlusIcon';
import { ListSkeleton } from '@/components/ui/ListSkeleton';
import { MessageCard } from '@/components/ui/MessageCard';
import { PageHeader } from '@/components/ui/PageHeader';
import { useToast } from '@/components/ui/ToastProvider';
import { useApiData } from '@/hooks/useApiData';
import { useDialog } from '@/hooks/useDialog';
import { getAccounts } from '@/lib/api';
import { formatTransferSent } from '@/lib/format';
import type { Transfer } from '@/lib/types';

const NewAccountDialog = dynamic(() =>
  import('@/components/accounts/NewAccountDialog').then((module) => module.NewAccountDialog),
);

const NewTransferDialog = dynamic(() =>
  import('@/components/transfers/NewTransferDialog').then((module) => module.NewTransferDialog),
);

export function AccountsScreen() {
  const accounts = useApiData(getAccounts);
  const showToast = useToast();
  const accountDialog = useDialog();
  const transferDialog = useDialog();
  const results = useRef<HTMLDivElement>(null);

  function retryLoading() {
    accounts.reload();
    results.current?.focus();
  }

  function handleAccountCreated() {
    accountDialog.closeThen(() => showToast('Account created'));
    accounts.reload();
  }

  function handleTransferSent(transfer: Transfer) {
    transferDialog.closeThen(() => showToast(formatTransferSent(transfer)));
    accounts.reload();
  }

  return (
    <>
      <PageHeader
        title="Accounts"
        actions={
          <>
            <Button variant="outlined" startIcon={<PlusIcon />} onClick={accountDialog.open}>
              New account
            </Button>
            <Button variant="contained" startIcon={<PlusIcon />} onClick={transferDialog.open}>
              New transfer
            </Button>
          </>
        }
      />
      <Box ref={results} tabIndex={-1} sx={{ '&:focus': { outline: 'none' } }}>
        {accounts.error ? (
          <MessageCard
            icon={<ErrorIcon />}
            message={accounts.error}
            isAlert
            action={
              <Button variant="contained" onClick={retryLoading}>
                Try again
              </Button>
            }
          />
        ) : !accounts.data ? (
          <ListSkeleton label="Loading accounts" columns={accountsTableColumns} />
        ) : accounts.data.length === 0 ? (
          <MessageCard message="No accounts yet." />
        ) : (
          <>
            <AccountsTable accounts={accounts.data} />
            <AccountsList accounts={accounts.data} />
          </>
        )}
      </Box>
      {accountDialog.hasOpened && (
        <NewAccountDialog
          key={`account-${accountDialog.key}`}
          open={accountDialog.isOpen}
          onClose={accountDialog.close}
          onExited={accountDialog.handleExited}
          onCreated={handleAccountCreated}
        />
      )}
      {transferDialog.hasOpened && (
        <NewTransferDialog
          key={`transfer-${transferDialog.key}`}
          open={transferDialog.isOpen}
          onClose={transferDialog.close}
          onExited={transferDialog.handleExited}
          onSent={handleTransferSent}
        />
      )}
    </>
  );
}
