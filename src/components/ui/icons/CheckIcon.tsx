import type { SvgIconProps } from '@mui/material/SvgIcon';

import { StrokeIcon } from '@/components/ui/icons/StrokeIcon';

export function CheckIcon(props: SvgIconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="m5 12 5 5 9-10" />
    </StrokeIcon>
  );
}
