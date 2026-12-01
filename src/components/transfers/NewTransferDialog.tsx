'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import InputAdornment from '@mui/material/InputAdornment';
import OutlinedInput from '@mui/material/OutlinedInput';
import { useRef, useState, useTransition } from 'react';
import { flushSync } from 'react-dom';

import { AccountSelect } from '@/components/transfers/AccountSelect';
import { TransferSummary } from '@/components/transfers/TransferSummary';
import { FormDialog } from '@/components/ui/FormDialog';
import { FormField } from '@/components/ui/FormField';
import { ErrorIcon } from '@/components/ui/icons/ErrorIcon';
import { MessageCard } from '@/components/ui/MessageCard';
import { useApiData } from '@/hooks/useApiData';
import { createTransfer, getAccounts } from '@/lib/api';
import { ApiError, errorMessage } from '@/lib/errors';
import {
  nextFieldVisit,
  visibleFieldError,
  type FieldEvent,
  type FieldVisit,
} from '@/lib/fieldFeedback';
import { formatMoney, keepAmountCharacters, parseAmount } from '@/lib/money';
import type { Transfer } from '@/lib/types';
import { validateTransferForm, type TransferFormValues } from '@/lib/validation';

type Field = keyof TransferFormValues;

type NewTransferDialogProps = {
  open: boolean;
  onClose: () => void;
  onExited: () => void;
  onSent: (transfer: Transfer) => void;
};

const untouchedFields: Record<Field, FieldVisit> = {
  fromAccountId: 'untouched',
  toAccountId: 'untouched',
  amount: 'untouched',
};

export function NewTransferDialog({ open, onClose, onExited, onSent }: NewTransferDialogProps) {
  const accounts = useApiData(getAccounts);
  const [values, setValues] = useState<TransferFormValues>({
    fromAccountId: '',
    toAccountId: '',
    amount: '',
  });
  const [visits, setVisits] = useState(untouchedFields);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState<{ message: string; isInsufficientFunds: boolean }>();
  const [isSubmitting, startSubmitting] = useTransition();
  const fromInput = useRef<HTMLSelectElement>(null);
  const toInput = useRef<HTMLSelectElement>(null);
  const amountInput = useRef<HTMLInputElement>(null);

  const accountList = accounts.data ?? [];
  const isFormReady = accounts.data !== null && accounts.error === null;
  const formValues = {
    ...values,
    fromAccountId: values.fromAccountId || (accountList[0]?.id ?? ''),
  };
  const fromAccount = accountList.find((account) => account.id === formValues.fromAccountId);
  const toAccount = accountList.find((account) => account.id === formValues.toAccountId);
  const toOptions = accountList.filter((account) => account.id !== formValues.fromAccountId);
  const amount = parseAmount(formValues.amount);
  const { errors, request, isAmountOverBalance } = validateTransferForm(formValues, accountList);

  const shownFormError =
    formError?.isInsufficientFunds && isAmountOverBalance ? undefined : formError?.message;

  function shownError(field: Field, isLive = false) {
    return visibleFieldError({ error: errors[field], visit: visits[field], isSubmitted, isLive });
  }

  function track(field: Field, event: FieldEvent) {
    setVisits((current) => ({ ...current, [field]: nextFieldVisit(current[field], event) }));
  }

  function changeFromAccount(accountId: string) {
    setValues((current) => ({
      ...current,
      fromAccountId: accountId,
      toAccountId: current.toAccountId === accountId ? '' : current.toAccountId,
    }));
    setFormError(undefined);
    track('fromAccountId', 'edit');
  }

  function changeToAccount(accountId: string) {
    setValues((current) => ({ ...current, toAccountId: accountId }));
    setFormError(undefined);
    track('toAccountId', 'edit');
  }

  function changeAmount(text: string) {
    setValues((current) => ({ ...current, amount: keepAmountCharacters(text) }));
    setFormError(undefined);
    track('amount', 'edit');
  }

  function focusFirstInvalidField() {
    if (errors.fromAccountId) fromInput.current?.focus();
    else if (errors.toAccountId) toInput.current?.focus();
    else amountInput.current?.focus();
  }

  function handleSubmit() {
    if (!isFormReady) return;
    flushSync(() => {
      setIsSubmitted(true);
      setFormError(undefined);
    });
    if (!request) {
      focusFirstInvalidField();
      return;
    }
    startSubmitting(async () => {
      let transfer: Transfer;
      try {
        transfer = await createTransfer(request);
      } catch (error) {
        const isInsufficientFunds =
          error instanceof ApiError && error.code === 'INSUFFICIENT_FUNDS';
        setFormError({ message: errorMessage(error), isInsufficientFunds });
        if (isInsufficientFunds) accounts.reload();
        amountInput.current?.focus();
        return;
      }
      onSent(transfer);
    });
  }

  const submitLabel =
    fromAccount && amount.ok ? `Send ${formatMoney(amount.value, fromAccount.currency)}` : 'Send';

  return (
    <FormDialog
      open={open}
      title="New transfer"
      submitLabel={submitLabel}
      isSubmitting={isSubmitting}
      isSubmitDisabled={!isFormReady}
      formError={shownFormError}
      onSubmit={handleSubmit}
      onClose={onClose}
      onExited={onExited}
    >
      {accounts.error ? (
        <MessageCard
          icon={<ErrorIcon />}
          message={accounts.error}
          isAlert
          action={
            <Button variant="outlined" onClick={accounts.reload}>
              Try again
            </Button>
          }
        />
      ) : !accounts.data ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress aria-label="Loading accounts" />
        </Box>
      ) : (
        <>
          <AccountSelect
            label="From"
            accounts={accountList}
            value={formValues.fromAccountId}
            error={shownError('fromAccountId')}
            autoFocus
            inputRef={fromInput}
            onChange={changeFromAccount}
            onBlur={() => track('fromAccountId', 'blur')}
          />
          <AccountSelect
            label="To"
            accounts={toOptions}
            value={formValues.toAccountId}
            error={shownError('toAccountId')}
            placeholder="Choose an account"
            inputRef={toInput}
            onChange={changeToAccount}
            onBlur={() => track('toAccountId', 'blur')}
          />
          <FormField
            label="Amount"
            announcesChanges
            error={shownError('amount', isAmountOverBalance)}
            helperText={
              fromAccount && `Available: ${formatMoney(fromAccount.balance, fromAccount.currency)}`
            }
          >
            {(controlProps) => (
              <OutlinedInput
                {...controlProps}
                inputRef={amountInput}
                autoComplete="off"
                inputProps={{ inputMode: 'decimal' }}
                value={formValues.amount}
                onChange={(event) => changeAmount(event.target.value)}
                onBlur={() => track('amount', 'blur')}
                endAdornment={
                  fromAccount && (
                    <InputAdornment position="end">{fromAccount.currency}</InputAdornment>
                  )
                }
                sx={{ typography: 'h2', fontVariantNumeric: 'tabular-nums' }}
              />
            )}
          </FormField>
          {fromAccount && toAccount && amount.ok && (
            <TransferSummary
              amount={amount.value}
              from={fromAccount.currency}
              to={toAccount.currency}
            />
          )}
        </>
      )}
    </FormDialog>
  );
}
