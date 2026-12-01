import type { SvgIconProps } from '@mui/material/SvgIcon';

import { StrokeIcon } from '@/components/ui/icons/StrokeIcon';

export function SearchIcon(props: SvgIconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </StrokeIcon>
  );
}
