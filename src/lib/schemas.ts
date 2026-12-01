import * as z from 'zod/mini';

import { currencies } from '@/lib/currencies';

export const apiErrorCodes = [
  'VALIDATION_ERROR',
  'SAME_ACCOUNT',
  'ACCOUNT_NOT_FOUND',
  'INSUFFICIENT_FUNDS',
] as const;

const amountSchema = z.int().check(z.nonnegative());

export const accountSchema = z.object({
  id: z.string(),
  ownerId: z.int().check(z.nonnegative()),
  currency: z.enum(currencies),
  balance: amountSchema,
});

export const transferSchema = z.object({
  id: z.string(),
  fromAccountId: z.string(),
  toAccountId: z.string(),
  fromCurrency: z.enum(currencies),
  toCurrency: z.enum(currencies),
  amountSent: amountSchema,
  amountReceived: amountSchema,
  createdAt: z.iso.datetime(),
});

export const createAccountRequestSchema = z.object({
  ownerId: z.int().check(z.nonnegative()),
  currency: z.enum(currencies),
});

export const createTransferRequestSchema = z.object({
  fromAccountId: z.string(),
  toAccountId: z.string(),
  amount: z.int().check(z.positive()),
});

export const apiErrorResponseSchema = z.object({
  code: z.enum(apiErrorCodes),
});
