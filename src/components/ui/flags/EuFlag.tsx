import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon';

const europeBlue = '#003399';
const europeYellow = '#FFCC00';
const starCount = 12;
const ringRadius = 6.5;
const starOuterRadius = 1.15;
const starInnerRadius = 0.46;

function starPoints(centerX: number, centerY: number) {
  return Array.from({ length: 10 }, (_, pointIndex) => {
    const radius = pointIndex % 2 === 0 ? starOuterRadius : starInnerRadius;
    const angle = -Math.PI / 2 + (pointIndex * Math.PI) / 5;
    return `${(centerX + radius * Math.cos(angle)).toFixed(2)},${(centerY + radius * Math.sin(angle)).toFixed(2)}`;
  }).join(' ');
}

const stars = Array.from({ length: starCount }, (_, starIndex) => {
  const angle = (starIndex * 2 * Math.PI) / starCount;
  return starPoints(12 + ringRadius * Math.cos(angle), 12 + ringRadius * Math.sin(angle));
});

export function EuFlag(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 24 24" {...props}>
      <rect width="24" height="24" fill={europeBlue} />
      {stars.map((points) => (
        <polygon key={points} points={points} fill={europeYellow} />
      ))}
    </SvgIcon>
  );
}
