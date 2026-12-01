import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

import { TransferAmount } from '@/components/transfers/TransferAmount';
import { formatDateTime, formatTransferRoute } from '@/lib/format';
import type { Transfer } from '@/lib/types';

export function TransfersList({ transfers }: { transfers: Transfer[] }) {
  return (
    <Paper
      component="ul"
      role="list"
      aria-label="Transfers"
      sx={{ display: { md: 'none' }, listStyle: 'none', m: 0, px: { xs: 1.5, sm: 2 }, py: 1 }}
    >
      {transfers.map((transfer) => (
        <Box
          component="li"
          key={transfer.id}
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            columnGap: { xs: 1.5, sm: 2 },
            rowGap: 0.5,
            py: 1.5,
          }}
        >
          <Box sx={{ flex: '1 1 min-content' }}>
            <Typography sx={{ fontWeight: 'fontWeightMedium' }}>
              {formatTransferRoute(transfer)}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              <time dateTime={transfer.createdAt}>{formatDateTime(transfer.createdAt)}</time>
            </Typography>
          </Box>
          <Box sx={{ ml: 'auto' }}>
            <TransferAmount transfer={transfer} />
          </Box>
        </Box>
      ))}
    </Paper>
  );
}
