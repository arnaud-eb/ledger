import Box from '@mui/material/Box';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';

import { AppNav } from '@/components/ui/AppNav';
import { AppProviders } from '@/components/ui/AppProviders';
import { layout } from '@/theme';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

export const metadata: Metadata = {
  title: { template: '%s · Ledger', default: 'Ledger' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <AppRouterCacheProvider>
          <AppProviders>
            <Box sx={{ display: 'flex', minHeight: '100dvh' }}>
              <AppNav />
              <Box
                component="main"
                sx={{
                  flex: 1,
                  minWidth: 0,
                  maxWidth: layout.contentMaxWidth,
                  mx: 'auto',
                  px: { xs: 2, md: 4 },
                  pt: { xs: `${layout.pageGutterY}px`, md: 4 },
                  pb: { xs: `${layout.bottomNavHeight + layout.pageGutterY}px`, md: 4 },
                }}
              >
                {children}
              </Box>
            </Box>
          </AppProviders>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
