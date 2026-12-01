import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

export function PageHeader({ title, actions }: { title: string; actions?: ReactNode }) {
  return (
    <Box
      component="header"
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        mb: { xs: 3, md: 4 },
      }}
    >
      <Typography variant="h1">{title}</Typography>
      {actions && (
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 2,
            justifyContent: 'flex-end',
            '&:has(> :nth-child(2))': {
              flexBasis: { xs: '100%', md: 'auto' },
              '& > *': { flex: { xs: 1, md: 'none' } },
            },
          }}
        >
          {actions}
        </Box>
      )}
    </Box>
  );
}
