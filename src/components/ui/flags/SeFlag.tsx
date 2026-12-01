import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon';

const swedishBlue = '#006AA7';
const swedishYellow = '#FECC00';

export function SeFlag(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 16 10" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="16" height="10" fill={swedishBlue} />
      <rect x="5" width="2" height="10" fill={swedishYellow} />
      <rect y="4" width="16" height="2" fill={swedishYellow} />
    </SvgIcon>
  );
}
