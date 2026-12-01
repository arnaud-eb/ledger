import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

import { CurrencyAvatar } from '@/components/ui/CurrencyAvatar';
import { Money } from '@/components/ui/Money';
import { formatAccountLabel } from '@/lib/money';
import type { Account } from '@/lib/types';

export function AccountsList({ accounts }: { accounts: Account[] }) {
  return (
    <Paper
      component="ul"
      role="list"
      aria-label="Accounts"
      sx={{ display: { md: 'none' }, listStyle: 'none', m: 0, px: { xs: 1.5, sm: 2 }, py: 1 }}
    >
      {accounts.map((account) => (
        <Box
          component="li"
          key={account.id}
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            columnGap: { xs: 1.5, sm: 2 },
            rowGap: 0.5,
            py: 1.5,
          }}
        >
          <CurrencyAvatar currency={account.currency} />
          <Box sx={{ flex: '1 0 auto' }}>
            <Typography sx={{ fontWeight: 'fontWeightMedium' }}>
              {formatAccountLabel(account)}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Owner {account.ownerId}
            </Typography>
          </Box>
          <Typography sx={{ fontWeight: 'fontWeightMedium', ml: 'auto' }}>
            <Money amount={account.balance} currency={account.currency} />
          </Typography>
        </Box>
      ))}
    </Paper>
  );
}
