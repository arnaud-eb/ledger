import type * as z from 'zod/mini';

import type {
  accountSchema,
  apiErrorCodes,
  createAccountRequestSchema,
  createTransferRequestSchema,
  transferSchema,
} from '@/lib/schemas';

export type Account = z.infer<typeof accountSchema>;
export type Transfer = z.infer<typeof transferSchema>;
export type CreateAccountRequest = z.infer<typeof createAccountRequestSchema>;
export type CreateTransferRequest = z.infer<typeof createTransferRequestSchema>;
export type ApiErrorCode = (typeof apiErrorCodes)[number];

export type Result<Value, Code extends string> =
  { ok: true; value: Value } | { ok: false; code: Code };
