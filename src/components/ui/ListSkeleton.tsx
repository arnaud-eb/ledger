import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';

import { layout, visuallyHidden } from '@/theme';

const rowKeys = ['first', 'second', 'third'];

export function ListSkeleton({ label }: { label: string }) {
  return (
    <Paper aria-busy="true">
      <Box role="status" sx={visuallyHidden}>
        {label}
      </Box>
      {rowKeys.map((rowKey) => (
        <Box
          key={rowKey}
          aria-hidden
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            px: { xs: 2, md: 4.5 },
            py: 2,
            '& + &': { borderTop: 1, borderColor: 'divider' },
          }}
        >
          <Skeleton variant="circular" width={layout.avatarSize} height={layout.avatarSize} />
          <Box sx={{ flex: 1 }}>
            <Skeleton width="40%" />
            <Skeleton width="25%" />
          </Box>
          <Skeleton width="20%" />
        </Box>
      ))}
    </Paper>
  );
}
