import type { SvgIconProps } from '@mui/material/SvgIcon';

import { StrokeIcon } from '@/components/ui/icons/StrokeIcon';

export function ArrowRightIcon(props: SvgIconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </StrokeIcon>
  );
}
