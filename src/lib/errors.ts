import type { ApiErrorCode } from '@/lib/types';

export const genericErrorMessage = 'Something went wrong. Please try again.';

export const validationMessages = {
  ownerIdRequired: 'Enter an owner ID.',
  ownerIdNotWholeNumber: 'Owner ID must be a whole number.',
  accountRequired: 'Choose an account.',
  sameAccount: 'Choose a different account.',
  amountRequired: 'Enter an amount.',
  amountNotPositive: 'Amount must be more than 0.',
  amountTooManyDecimals: 'Use at most 2 decimals.',
};

export function invalidAmountMessage(formattedExample: string) {
  return `Enter a valid amount, like ${formattedExample}.`;
}

export function notEnoughMoneyMessage(formattedBalance: string) {
  return `Not enough money. Available: ${formattedBalance}`;
}

export type ClientErrorCode = ApiErrorCode | 'NETWORK_ERROR' | 'UNEXPECTED_RESPONSE';

export class ApiError extends Error {
  constructor(
    readonly code: ClientErrorCode,
    options?: ErrorOptions,
  ) {
    super(code, options);
    this.name = 'ApiError';
  }
}

const apiErrorMessages: Record<ClientErrorCode, string> = {
  VALIDATION_ERROR: genericErrorMessage,
  SAME_ACCOUNT: validationMessages.sameAccount,
  ACCOUNT_NOT_FOUND: genericErrorMessage,
  INSUFFICIENT_FUNDS: 'Not enough money.',
  NETWORK_ERROR: genericErrorMessage,
  UNEXPECTED_RESPONSE: genericErrorMessage,
};

export function errorMessage(error: unknown) {
  return error instanceof ApiError ? apiErrorMessages[error.code] : genericErrorMessage;
}
