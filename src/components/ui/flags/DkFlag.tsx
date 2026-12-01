import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon';

const danishRed = '#C8102E';
const white = '#FFFFFF';

export function DkFlag(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 37 28" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="37" height="28" fill={danishRed} />
      <rect x="12" width="4" height="28" fill={white} />
      <rect y="12" width="37" height="4" fill={white} />
    </SvgIcon>
  );
}
