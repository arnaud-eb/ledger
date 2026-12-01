'use client';

import Box from '@mui/material/Box';
import Snackbar from '@mui/material/Snackbar';
import visuallyHidden from '@mui/utils/visuallyHidden';
import { createContext, use, useState, type ReactNode } from 'react';

import { CheckIcon } from '@/components/ui/icons/CheckIcon';
import { layout } from '@/theme';

type Toast = { id: number; message: string; open: boolean };

const ToastContext = createContext<((message: string) => void) | null>(null);

const toastDurationMs = 4000;
const toastOffsetAboveBottomNav = layout.bottomNavHeight + layout.floatingGap;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast>({ id: 0, message: '', open: false });

  function showToast(message: string) {
    setToast((current) => ({ id: current.id + 1, message, open: true }));
  }

  function hideToast() {
    setToast((current) => ({ ...current, open: false }));
  }

  return (
    <ToastContext value={showToast}>
      {children}
      <Box role="status" sx={visuallyHidden}>
        {toast.open && <span key={toast.id}>{toast.message}</span>}
      </Box>
      <Snackbar
        key={toast.id}
        open={toast.open}
        autoHideDuration={toastDurationMs}
        onClose={(_event, reason) => {
          if (reason !== 'clickaway') hideToast();
        }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        sx={{
          bottom: {
            xs: toastOffsetAboveBottomNav,
            sm: toastOffsetAboveBottomNav,
            md: 2 * layout.floatingGap,
          },
        }}
        slotProps={{ content: { role: 'presentation', 'aria-hidden': true } }}
        message={
          <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <CheckIcon fontSize="small" />
            {toast.message}
          </Box>
        }
      />
    </ToastContext>
  );
}

export function useToast() {
  const showToast = use(ToastContext);
  if (showToast === null) throw new Error('useToast must be used inside ToastProvider');
  return showToast;
}
