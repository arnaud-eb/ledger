'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import dynamic from 'next/dynamic';
import { useRef } from 'react';

import { TransfersList } from '@/components/transfers/TransfersList';
import { TransfersTable, transfersTableColumns } from '@/components/transfers/TransfersTable';
import { ErrorIcon } from '@/components/ui/icons/ErrorIcon';
import { PlusIcon } from '@/components/ui/icons/PlusIcon';
import { ListSkeleton } from '@/components/ui/ListSkeleton';
import { MessageCard } from '@/components/ui/MessageCard';
import { PageHeader } from '@/components/ui/PageHeader';
import { useToast } from '@/components/ui/ToastProvider';
import { useApiData } from '@/hooks/useApiData';
import { useDialog } from '@/hooks/useDialog';
import { getTransfers } from '@/lib/api';
import { formatTransferSent } from '@/lib/format';
import type { Transfer } from '@/lib/types';

const NewTransferDialog = dynamic(() =>
  import('@/components/transfers/NewTransferDialog').then((module) => module.NewTransferDialog),
);

export function TransfersScreen() {
  const transfers = useApiData(getTransfers);
  const showToast = useToast();
  const transferDialog = useDialog();
  const results = useRef<HTMLDivElement>(null);

  function retryLoading() {
    transfers.reload();
    results.current?.focus();
  }

  function handleTransferSent(transfer: Transfer) {
    transferDialog.closeThen(() => showToast(formatTransferSent(transfer)));
    transfers.reload();
  }

  return (
    <>
      <PageHeader
        title="Transfers"
        actions={
          <Button variant="contained" startIcon={<PlusIcon />} onClick={transferDialog.open}>
            New transfer
          </Button>
        }
      />
      <Box ref={results} tabIndex={-1} sx={{ '&:focus': { outline: 'none' } }}>
        {transfers.error ? (
          <MessageCard
            icon={<ErrorIcon />}
            message={transfers.error}
            isAlert
            action={
              <Button variant="contained" onClick={retryLoading}>
                Try again
              </Button>
            }
          />
        ) : !transfers.data ? (
          <ListSkeleton
            label="Loading transfers"
            columns={transfersTableColumns}
            hasAvatar={false}
          />
        ) : transfers.data.length === 0 ? (
          <MessageCard message="No transfers yet." />
        ) : (
          <>
            <TransfersTable transfers={transfers.data} />
            <TransfersList transfers={transfers.data} />
          </>
        )}
      </Box>
      {transferDialog.hasOpened && (
        <NewTransferDialog
          key={transferDialog.key}
          open={transferDialog.isOpen}
          onClose={transferDialog.close}
          onExited={transferDialog.handleExited}
          onSent={handleTransferSent}
        />
      )}
    </>
  );
}
