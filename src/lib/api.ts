import * as z from 'zod/mini';

import { basePath } from '@/lib/basePath';
import { ApiError } from '@/lib/errors';
import { accountSchema, apiErrorResponseSchema, transferSchema } from '@/lib/schemas';
import type { CreateAccountRequest, CreateTransferRequest } from '@/lib/types';
import { ensureMockApi } from '@/mocks/start';

async function request<Data>(path: string, schema: z.ZodMiniType<Data>, body?: unknown) {
  const init: RequestInit | undefined =
    body === undefined
      ? undefined
      : {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        };
  let response: Response;
  try {
    await ensureMockApi();
    response = await fetch(`${basePath}/api${path}`, init);
  } catch (error) {
    throw new ApiError('NETWORK_ERROR', { cause: error });
  }

  const responseBody: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const errorBody = apiErrorResponseSchema.safeParse(responseBody);
    throw new ApiError(errorBody.success ? errorBody.data.code : 'UNEXPECTED_RESPONSE');
  }

  const data = schema.safeParse(responseBody);
  if (!data.success) throw new ApiError('UNEXPECTED_RESPONSE');
  return data.data;
}

export function getAccounts() {
  return request('/accounts', z.array(accountSchema));
}

export function createAccount(account: CreateAccountRequest) {
  return request('/accounts', accountSchema, account);
}

export function getTransfers() {
  return request('/transfers', z.array(transferSchema));
}

export function createTransfer(transfer: CreateTransferRequest) {
  return request('/transfers', transferSchema, transfer);
}
