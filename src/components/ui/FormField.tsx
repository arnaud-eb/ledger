import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import { createContext, use, useId, type ReactNode } from 'react';

export const FieldsDisabledContext = createContext(false);

type ControlProps = { id: string; 'aria-describedby'?: string };

type FormFieldProps = {
  label: string;
  error?: string;
  helperText?: string;
  announcesChanges?: boolean;
  children: (controlProps: ControlProps) => ReactNode;
};

export function FormField({
  label,
  error,
  helperText,
  announcesChanges = false,
  children,
}: FormFieldProps) {
  const id = useId();
  const isDisabled = use(FieldsDisabledContext);
  const description = error ?? helperText;
  const descriptionId = `${id}-description`;

  return (
    <FormControl error={Boolean(error)} disabled={isDisabled} fullWidth sx={{ gap: 1 }}>
      <FormLabel htmlFor={id}>{label}</FormLabel>
      {children({ id, 'aria-describedby': description ? descriptionId : undefined })}
      {description && (
        <FormHelperText
          id={descriptionId}
          aria-live={announcesChanges ? 'polite' : undefined}
          sx={{ m: 0 }}
        >
          {description}
        </FormHelperText>
      )}
    </FormControl>
  );
}
