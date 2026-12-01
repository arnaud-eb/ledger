import { describe, expect, it } from 'vitest';

import { notEnoughMoneyMessage } from '@/lib/errors';
import { formatMoney } from '@/lib/money';
import type { Account } from '@/lib/types';
import { validateAccountForm, validateTransferForm } from '@/lib/validation';

describe('validateAccountForm', () => {
  it('asks for an owner ID when only spaces are typed', () => {
    expect(validateAccountForm({ ownerId: '   ', currency: 'EUR' })).toEqual({
      errors: { ownerId: 'Enter an owner ID.' },
      request: null,
    });
  });

  it.each(['1e3', '1.5', '-1'])('rejects %j as not a whole number', (ownerId) => {
    expect(validateAccountForm({ ownerId, currency: 'EUR' }).errors).toEqual({
      ownerId: 'Owner ID must be a whole number.',
    });
  });

  it('returns the request for a valid form', () => {
    expect(validateAccountForm({ ownerId: ' 101 ', currency: 'SEK' })).toEqual({
      errors: {},
      request: { ownerId: 101, currency: 'SEK' },
    });
  });
});

describe('validateTransferForm', () => {
  const accounts: Account[] = [
    { id: '10001001', ownerId: 101, currency: 'EUR', balance: 1_245_000 },
    { id: '10001002', ownerId: 102, currency: 'SEK', balance: 4_830_000 },
  ];
  const valid = { fromAccountId: '10001001', toAccountId: '10001002', amount: '500' };

  function errorsFor(values: Partial<typeof valid>) {
    return validateTransferForm({ ...valid, ...values }, accounts, 'fr-LU').errors;
  }

  it('asks to choose both accounts', () => {
    expect(errorsFor({ fromAccountId: '', toAccountId: '' })).toEqual({
      fromAccountId: 'Choose an account.',
      toAccountId: 'Choose an account.',
    });
  });

  it('refuses the same account on both sides', () => {
    expect(errorsFor({ toAccountId: '10001001' })).toEqual({
      toAccountId: 'Choose a different account.',
    });
  });

  it.each([
    ['', 'Enter an amount.'],
    ['0', 'Amount must be more than 0.'],
    ['1,234', 'Use at most 2 decimals.'],
    ['1,2,3', 'Enter a valid amount, like 1.250,50.'],
  ])('rejects the amount %j', (amount, message) => {
    expect(errorsFor({ amount })).toEqual({ amount: message });
  });

  it('shows the available balance when there is not enough money, as a live error', () => {
    const validation = validateTransferForm({ ...valid, amount: '12450,01' }, accounts, 'fr-LU');
    expect(validation.errors).toEqual({
      amount: notEnoughMoneyMessage(formatMoney(1_245_000, 'EUR', 'fr-LU')),
    });
    expect(validation.isAmountOverBalance).toBe(true);
  });

  it('reads the thousands separator of the locale', () => {
    expect(errorsFor({ amount: '12.450,00' })).toEqual({});
  });

  it('allows sending the whole balance', () => {
    expect(errorsFor({ amount: '12450' })).toEqual({});
  });

  it('returns the request in cents for a valid form', () => {
    expect(validateTransferForm({ ...valid, amount: '500,5' }, accounts, 'fr-LU')).toEqual({
      errors: {},
      request: { fromAccountId: '10001001', toAccountId: '10001002', amount: 50_050 },
      isAmountOverBalance: false,
    });
  });
});
