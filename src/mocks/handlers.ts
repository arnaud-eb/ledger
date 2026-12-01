import { delay, http, HttpResponse } from 'msw';

import { createAccountRequestSchema, createTransferRequestSchema } from '@/lib/schemas';
import type { ApiErrorCode } from '@/lib/types';
import { createDb } from '@/mocks/db';
import { createSeed } from '@/mocks/seed';

const db = createDb(createSeed());

const statusByErrorCode: Record<ApiErrorCode, number> = {
  VALIDATION_ERROR: 400,
  ACCOUNT_NOT_FOUND: 422,
  SAME_ACCOUNT: 422,
  INSUFFICIENT_FUNDS: 422,
};

function errorResponse(code: ApiErrorCode) {
  return HttpResponse.json({ code }, { status: statusByErrorCode[code] });
}

export const handlers = [
  http.get('*/api/accounts', async () => {
    await delay();
    return HttpResponse.json(db.listAccounts());
  }),

  http.post('*/api/accounts', async ({ request }) => {
    await delay();
    const body = createAccountRequestSchema.safeParse(await request.json().catch(() => null));
    if (!body.success) return errorResponse('VALIDATION_ERROR');
    const result = db.createAccount(body.data);
    return result.ok
      ? HttpResponse.json(result.value, { status: 201 })
      : errorResponse(result.code);
  }),

  http.get('*/api/transfers', async () => {
    await delay();
    return HttpResponse.json(db.listTransfers());
  }),

  http.post('*/api/transfers', async ({ request }) => {
    await delay();
    const body = createTransferRequestSchema.safeParse(await request.json().catch(() => null));
    if (!body.success) return errorResponse('VALIDATION_ERROR');
    const result = db.createTransfer(body.data);
    return result.ok
      ? HttpResponse.json(result.value, { status: 201 })
      : errorResponse(result.code);
  }),
];
