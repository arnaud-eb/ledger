import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon';
import { useId } from 'react';

const unionBlue = '#012169';
const unionRed = '#C8102E';
const white = '#FFFFFF';

export function UkFlag(props: SvgIconProps) {
  const diagonalClipId = useId();
  return (
    <SvgIcon viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" {...props}>
      <clipPath id={diagonalClipId}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill={unionBlue} />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke={white} strokeWidth="6" />
      <path
        d="M0,0 L60,30 M60,0 L0,30"
        clipPath={`url(#${diagonalClipId})`}
        stroke={unionRed}
        strokeWidth="4"
      />
      <path d="M30,0 v30 M0,15 h60" stroke={white} strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke={unionRed} strokeWidth="6" />
    </SvgIcon>
  );
}
