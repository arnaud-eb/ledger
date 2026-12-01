import Box from '@mui/material/Box';
import visuallyHidden from '@mui/utils/visuallyHidden';

import { Money } from '@/components/ui/Money';
import type { Transfer } from '@/lib/types';

export function TransferAmount({ transfer }: { transfer: Transfer }) {
  return (
    <Box sx={{ textAlign: 'right' }}>
      <Box sx={{ fontWeight: 'fontWeightMedium' }}>
        <Money amount={transfer.amountSent} currency={transfer.fromCurrency} />
      </Box>
      {transfer.fromCurrency !== transfer.toCurrency && (
        <Box sx={{ color: 'text.secondary' }}>
          <Box component="span" sx={visuallyHidden}>
            received{' '}
          </Box>
          <Money amount={transfer.amountReceived} currency={transfer.toCurrency} />
        </Box>
      )}
    </Box>
  );
}
