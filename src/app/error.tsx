'use client';

import Button from '@mui/material/Button';
import { useEffect } from 'react';

import { ErrorIcon } from '@/components/ui/icons/ErrorIcon';
import { MessageCard } from '@/components/ui/MessageCard';

export default function RouteError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <MessageCard
      icon={<ErrorIcon />}
      title="Something went wrong"
      message="Please try again."
      fullPage
      action={
        <Button variant="contained" onClick={retry}>
          Try again
        </Button>
      }
    />
  );
}
