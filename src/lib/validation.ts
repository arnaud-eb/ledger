import type { Currency } from '@/lib/currencies';
import { invalidAmountMessage, notEnoughMoneyMessage, validationMessages } from '@/lib/errors';
import { formatAmountExample, formatMoney, parseAmount, type AmountParseError } from '@/lib/money';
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

function amountErrorMessage(code: AmountParseError, locale?: string) {
  const messages: Record<AmountParseError, string> = {
    missing: validationMessages.amountRequired,
    invalid: invalidAmountMessage(formatAmountExample(locale)),
    tooManyDecimals: validationMessages.amountTooManyDecimals,
    notPositive: validationMessages.amountNotPositive,
  };
  return messages[code];
}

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
  const amount = parseAmount(values.amount, locale);

  if (!fromAccount) errors.fromAccountId = validationMessages.accountRequired;

  if (!toAccount) errors.toAccountId = validationMessages.accountRequired;
  else if (toAccount.id === values.fromAccountId)
    errors.toAccountId = validationMessages.sameAccount;

  const isAmountOverBalance = Boolean(
    amount.ok && fromAccount && amount.value > fromAccount.balance,
  );
  if (!amount.ok) errors.amount = amountErrorMessage(amount.code, locale);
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
