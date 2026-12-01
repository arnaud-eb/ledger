import type { Currency } from '@/lib/currencies';
import { validationMessages, notEnoughMoneyMessage } from '@/lib/errors';
import { formatMoney, parseAmount, type AmountParseError } from '@/lib/money';
import { createAccountRequestSchema } from '@/lib/schemas';
import type { Account, CreateAccountRequest, CreateTransferRequest } from '@/lib/types';

export type FieldErrors<Field extends string> = Partial<Record<Field, string>>;

export type FormValidation<Field extends string, Request> = {
  errors: FieldErrors<Field>;
  request: Request | null;
};

export type AccountFormValues = { ownerId: string; currency: Currency };

export type TransferFormValues = { fromAccountId: string; toAccountId: string; amount: string };

export type TransferFormValidation = FormValidation<
  keyof TransferFormValues,
  CreateTransferRequest
> & { isAmountOverBalance: boolean };

const wholeNumberPattern = /^\d+$/;

const amountErrorMessages: Record<AmountParseError, string> = {
  invalid: validationMessages.amountRequired,
  tooManyDecimals: validationMessages.amountTooManyDecimals,
  notPositive: validationMessages.amountNotPositive,
};

export function validateAccountForm(
  values: AccountFormValues,
): FormValidation<'ownerId', CreateAccountRequest> {
  const ownerId = values.ownerId.trim();
  if (ownerId === '') {
    return { errors: { ownerId: validationMessages.ownerIdRequired }, request: null };
  }
  const parsedOwnerId = createAccountRequestSchema.shape.ownerId.safeParse(
    wholeNumberPattern.test(ownerId) ? Number(ownerId) : Number.NaN,
  );
  if (!parsedOwnerId.success) {
    return { errors: { ownerId: validationMessages.ownerIdNotWholeNumber }, request: null };
  }
  return { errors: {}, request: { ownerId: parsedOwnerId.data, currency: values.currency } };
}

export function validateTransferForm(
  values: TransferFormValues,
  accounts: Account[],
  locale?: string,
): TransferFormValidation {
  const errors: FieldErrors<keyof TransferFormValues> = {};
  const fromAccount = accounts.find((account) => account.id === values.fromAccountId);
  const toAccount = accounts.find((account) => account.id === values.toAccountId);
  const amount = parseAmount(values.amount);

  if (!fromAccount) errors.fromAccountId = validationMessages.accountRequired;

  if (!toAccount) errors.toAccountId = validationMessages.accountRequired;
  else if (toAccount.id === values.fromAccountId)
    errors.toAccountId = validationMessages.sameAccount;

  const isAmountOverBalance = Boolean(
    amount.ok && fromAccount && amount.value > fromAccount.balance,
  );
  if (!amount.ok) errors.amount = amountErrorMessages[amount.code];
  else if (fromAccount && isAmountOverBalance) {
    errors.amount = notEnoughMoneyMessage(
      formatMoney(fromAccount.balance, fromAccount.currency, locale),
    );
  }

  if (!fromAccount || !toAccount || !amount.ok || Object.keys(errors).length > 0) {
    return { errors, request: null, isAmountOverBalance };
  }
  return {
    errors: {},
    request: { fromAccountId: fromAccount.id, toAccountId: toAccount.id, amount: amount.value },
    isAmountOverBalance,
  };
}
