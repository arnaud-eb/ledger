import type { SvgIconProps } from '@mui/material/SvgIcon';

import { StrokeIcon } from '@/components/ui/icons/StrokeIcon';

export function TransferIcon(props: SvgIconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M20 8H5" />
      <path d="M8 4 4 8l4 4" />
      <path d="M4 16h15" />
      <path d="m16 12 4 4-4 4" />
    </StrokeIcon>
  );
}
