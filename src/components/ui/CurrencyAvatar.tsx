import Avatar from '@mui/material/Avatar';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import type { ComponentType } from 'react';

import { DkFlag } from '@/components/ui/flags/DkFlag';
import { EuFlag } from '@/components/ui/flags/EuFlag';
import { SeFlag } from '@/components/ui/flags/SeFlag';
import { UkFlag } from '@/components/ui/flags/UkFlag';
import type { Currency } from '@/lib/currencies';
import { layout } from '@/theme';

const flagByCurrency: Record<Currency, ComponentType<SvgIconProps>> = {
  EUR: EuFlag,
  GBP: UkFlag,
  SEK: SeFlag,
  DKK: DkFlag,
};

export function CurrencyAvatar({ currency }: { currency: Currency }) {
  const Flag = flagByCurrency[currency];
  return (
    <Avatar
      aria-hidden
      sx={{
        width: layout.avatarSize,
        height: layout.avatarSize,
        bgcolor: 'surface.raised',
        flexShrink: 0,
      }}
    >
      <Flag sx={{ width: '100%', height: '100%' }} />
    </Avatar>
  );
}
