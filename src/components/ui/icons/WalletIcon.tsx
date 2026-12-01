import type { SvgIconProps } from '@mui/material/SvgIcon';

import { StrokeIcon } from '@/components/ui/icons/StrokeIcon';

export function WalletIcon(props: SvgIconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M3 10h18" />
      <path d="M15 15h2" />
    </StrokeIcon>
  );
}
