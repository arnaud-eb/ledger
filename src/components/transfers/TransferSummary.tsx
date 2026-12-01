import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { Money } from '@/components/ui/Money';
import type { Currency } from '@/lib/currencies';
import { formatRate } from '@/lib/format';
import { convert } from '@/lib/fx';
import { insetSurfaceClassName } from '@/theme';

type TransferSummaryProps = { amount: number; from: Currency; to: Currency };

export function TransferSummary({ amount, from, to }: TransferSummaryProps) {
  return (
    <Box
      className={insetSurfaceClassName}
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        columnGap: 2,
        rowGap: 0.5,
        p: 2,
        borderRadius: 1,
        bgcolor: 'background.default',
      }}
    >
      <Typography sx={{ color: 'text.secondary' }}>Recipient gets</Typography>
      <Box sx={{ textAlign: 'right', ml: 'auto' }}>
        <Typography sx={{ fontWeight: 'fontWeightBold' }}>
          <Money amount={convert(amount, from, to)} currency={to} />
        </Typography>
        {from !== to && (
          <Typography
            variant="body2"
            sx={{ color: 'text.secondary', fontVariantNumeric: 'tabular-nums' }}
          >
            {formatRate(from, to)}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
