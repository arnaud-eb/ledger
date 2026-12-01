'use client';

import OutlinedInput from '@mui/material/OutlinedInput';
import { useRef, useState, useTransition } from 'react';
import { flushSync } from 'react-dom';

import { FormDialog } from '@/components/ui/FormDialog';
import { FormField } from '@/components/ui/FormField';
import { SelectInput } from '@/components/ui/SelectInput';
import { createAccount } from '@/lib/api';
import { currencies, currencyNames, isCurrency } from '@/lib/currencies';
import { errorMessage } from '@/lib/errors';
import { nextFieldVisit, visibleFieldError, type FieldVisit } from '@/lib/fieldFeedback';
import type { Account } from '@/lib/types';
import { validateAccountForm, type AccountFormValues } from '@/lib/validation';

type NewAccountDialogProps = {
  open: boolean;
  onClose: () => void;
  onExited: () => void;
  onCreated: (account: Account) => void;
};

export function NewAccountDialog({ open, onClose, onExited, onCreated }: NewAccountDialogProps) {
  const [values, setValues] = useState<AccountFormValues>({ ownerId: '', currency: 'EUR' });
  const [ownerIdVisit, setOwnerIdVisit] = useState<FieldVisit>('untouched');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState<string>();
  const [isSubmitting, startSubmitting] = useTransition();
  const ownerIdInput = useRef<HTMLInputElement>(null);

  const { errors, request } = validateAccountForm(values);
  const ownerIdError = visibleFieldError({
    error: errors.ownerId,
    visit: ownerIdVisit,
    isSubmitted,
  });

  function handleSubmit() {
    flushSync(() => {
      setIsSubmitted(true);
      setFormError(undefined);
    });
    if (!request) {
      ownerIdInput.current?.focus();
      return;
    }
    startSubmitting(async () => {
      let account: Account;
      try {
        account = await createAccount(request);
      } catch (error) {
        setFormError(errorMessage(error));
        ownerIdInput.current?.focus();
        return;
      }
      onCreated(account);
    });
  }

  return (
    <FormDialog
      open={open}
      title="New account"
      submitLabel="Create account"
      isSubmitting={isSubmitting}
      formError={formError}
      onSubmit={handleSubmit}
      onClose={onClose}
      onExited={onExited}
    >
      <FormField label="Owner ID" error={ownerIdError}>
        {(controlProps) => (
          <OutlinedInput
            {...controlProps}
            inputRef={ownerIdInput}
            autoFocus
            autoComplete="off"
            inputProps={{ inputMode: 'numeric' }}
            value={values.ownerId}
            onChange={(event) => {
              setValues({ ...values, ownerId: event.target.value });
              setOwnerIdVisit((visit) => nextFieldVisit(visit, 'edit'));
            }}
            onBlur={() => setOwnerIdVisit((visit) => nextFieldVisit(visit, 'blur'))}
          />
        )}
      </FormField>
      <FormField label="Currency">
        {(controlProps) => (
          <SelectInput
            {...controlProps}
            value={values.currency}
            onChange={(event) => {
              const currency = event.target.value;
              if (isCurrency(currency)) setValues({ ...values, currency });
            }}
          >
            {currencies.map((currency) => (
              <option key={currency} value={currency}>
                {`${currency} · ${currencyNames[currency]}`}
              </option>
            ))}
          </SelectInput>
        )}
      </FormField>
    </FormDialog>
  );
}
