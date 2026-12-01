import Button from '@mui/material/Button';
import type { Metadata } from 'next';

import { ClientLink } from '@/components/ui/ClientLink';
import { SearchIcon } from '@/components/ui/icons/SearchIcon';
import { MessageCard } from '@/components/ui/MessageCard';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <MessageCard
      icon={<SearchIcon />}
      title="Page not found"
      message="This page does not exist."
      fullPage
      action={
        <Button variant="contained" component={ClientLink} href="/">
          Go to accounts
        </Button>
      }
    />
  );
}
