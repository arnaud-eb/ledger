'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';

import { AccountsList } from '@/components/accounts/AccountsList';
import { AccountsTable, accountsTableColumns } from '@/components/accounts/AccountsTable';
import { ErrorIcon } from '@/components/ui/icons/ErrorIcon';
import { PlusIcon } from '@/components/ui/icons/PlusIcon';
import { ListSkeleton } from '@/components/ui/ListSkeleton';
import { MessageCard } from '@/components/ui/MessageCard';
import { PageHeader } from '@/components/ui/PageHeader';
import { useToast } from '@/components/ui/ToastProvider';
import { useApiData } from '@/hooks/useApiData';
import { getAccounts } from '@/lib/api';

const NewAccountDialog = dynamic(() =>
  import('@/components/accounts/NewAccountDialog').then((module) => module.NewAccountDialog),
);

export function AccountsScreen() {
  const accounts = useApiData(getAccounts);
  const showToast = useToast();
  const [accountDialog, setAccountDialog] = useState({ open: false, key: 0 });
  const results = useRef<HTMLDivElement>(null);

  function retryLoading() {
    accounts.reload();
    results.current?.focus();
  }

  function openAccountDialog() {
    setAccountDialog((current) => ({ open: true, key: current.key + 1 }));
  }

  function closeAccountDialog() {
    setAccountDialog((current) => ({ ...current, open: false }));
  }

  function handleAccountCreated() {
    closeAccountDialog();
    showToast('Account created');
    accounts.reload();
  }

  return (
    <>
      <PageHeader
        title="Accounts"
        actions={
          <Button variant="outlined" startIcon={<PlusIcon />} onClick={openAccountDialog}>
            New account
          </Button>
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
      {accountDialog.key > 0 && (
        <NewAccountDialog
          key={accountDialog.key}
          open={accountDialog.open}
          onClose={closeAccountDialog}
          onCreated={handleAccountCreated}
        />
      )}
    </>
  );
}
