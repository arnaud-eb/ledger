import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

import { layout } from '@/theme';

type MessageCardProps = {
  icon: ReactNode;
  title?: string;
  message: string;
  action: ReactNode;
  fullPage?: boolean;
};

export function MessageCard({ icon, title, message, action, fullPage = false }: MessageCardProps) {
  const card = (
    <Paper
      role={title ? undefined : 'alert'}
      sx={{
        width: '100%',
        maxWidth: fullPage ? layout.messageCardMaxWidth : 'none',
        p: { xs: 3, md: fullPage ? 6 : 4 },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        textAlign: 'center',
      }}
    >
      <Avatar
        aria-hidden
        sx={{
          width: layout.messageIconSize,
          height: layout.messageIconSize,
          bgcolor: 'surface.raised',
          color: 'text.secondary',
        }}
      >
        {icon}
      </Avatar>
      {title && (
        <Typography variant="h2" component="h1">
          {title}
        </Typography>
      )}
      <Typography sx={{ color: title ? 'text.secondary' : 'text.primary' }}>{message}</Typography>
      <Box sx={{ mt: 1, width: { xs: '100%', sm: 'auto' }, '& > *': { width: '100%' } }}>
        {action}
      </Box>
    </Paper>
  );

  if (!fullPage) return card;

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: { xs: 'center', md: 'flex-start' },
        minHeight: {
          xs: `calc(100dvh - ${layout.bottomNavHeight + 2 * layout.pageGutterY}px)`,
          md: 'auto',
        },
        pt: { md: 16 },
      }}
    >
      {card}
    </Box>
  );
}
