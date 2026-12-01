'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useEffect, type FormEvent, type ReactNode, type RefObject } from 'react';

import { FieldsDisabledContext } from '@/components/ui/FormField';
import { CloseIcon } from '@/components/ui/icons/CloseIcon';
import { ErrorIcon } from '@/components/ui/icons/ErrorIcon';

type FormDialogProps = {
  open: boolean;
  title: string;
  submitLabel: string;
  isSubmitting: boolean;
  isSubmitDisabled?: boolean;
  formError?: string;
  focusOnFormError: RefObject<HTMLElement | null>;
  onSubmit: () => void;
  onClose: () => void;
  onExited?: () => void;
  children: ReactNode;
};

export function FormDialog({
  open,
  title,
  submitLabel,
  isSubmitting,
  isSubmitDisabled = false,
  formError,
  focusOnFormError,
  onSubmit,
  onClose,
  onExited,
  children,
}: FormDialogProps) {
  const theme = useTheme();
  const isFullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    if (!isSubmitting && formError) focusOnFormError.current?.focus();
  }, [isSubmitting, formError, focusOnFormError]);

  function closeUnlessSubmitting() {
    if (!isSubmitting) onClose();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  const closeButton = (
    <IconButton aria-label="Close" onClick={onClose} disabled={isSubmitting}>
      <CloseIcon />
    </IconButton>
  );

  return (
    <Dialog
      open={open}
      onClose={closeUnlessSubmitting}
      fullScreen={isFullScreen}
      fullWidth
      maxWidth="xs"
      slotProps={{ transition: { onExited } }}
    >
      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit}
        sx={{ display: 'flex', flexDirection: 'column', flex: 1, p: { xs: 2, sm: 3 }, gap: 2 }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            justifyContent: isFullScreen ? 'flex-start' : 'space-between',
          }}
        >
          {isFullScreen && closeButton}
          <DialogTitle variant="h2" sx={{ p: 0 }}>
            {title}
          </DialogTitle>
          {!isFullScreen && closeButton}
        </Box>
        <DialogContent sx={{ p: 0, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <FieldsDisabledContext value={isSubmitting}>{children}</FieldsDisabledContext>
          {formError && (
            <Typography
              role="alert"
              sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'errorText' }}
            >
              <ErrorIcon fontSize="small" />
              {formError}
            </Typography>
          )}
        </DialogContent>
        <DialogActions disableSpacing sx={{ p: 0, mt: isFullScreen ? 'auto' : 0 }}>
          <Button
            type="submit"
            variant="contained"
            loading={isSubmitting}
            disabled={isSubmitDisabled}
            fullWidth={isFullScreen}
          >
            {submitLabel}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
