import Box from '@mui/material/Box';

import type { Currency } from '@/lib/currencies';
import { formatMoney } from '@/lib/money';

export function Money({ amount, currency }: { amount: number; currency: Currency }) {
  return (
    <Box component="span" sx={{ fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
      {formatMoney(amount, currency)}
    </Box>
  );
}
