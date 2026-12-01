import { describe, expect, it } from 'vitest';

import { createDb } from '@/mocks/db';
import { createSeed } from '@/mocks/seed';

const fixedNow = new Date('2026-11-30T14:20:00.000Z');

function setup() {
  let idCounter = 0;
  return createDb(createSeed(), {
    now: () => fixedNow,
    createId: () => `transfer-${(idCounter += 1)}`,
  });
}

function balanceOf(db: ReturnType<typeof setup>, accountId: string) {
  return db.listAccounts().find((account) => account.id === accountId)?.balance;
}

describe('accounts', () => {
  it('gives new accounts the next account numbers and a balance of 0', () => {
    const db = setup();
    const first = db.createAccount({ ownerId: 101, currency: 'GBP' });
    const second = db.createAccount({ ownerId: 7, currency: 'DKK' });

    expect(first).toEqual({
      ok: true,
      value: { id: '10001004', ownerId: 101, currency: 'GBP', balance: 0 },
    });
    expect(second.ok && second.value.id).toBe('10001005');
    expect(db.listAccounts()).toHaveLength(5);
  });

  it('rejects an invalid owner ID', () => {
    expect(setup().createAccount({ ownerId: -1, currency: 'EUR' })).toEqual({
      ok: false,
      code: 'VALIDATION_ERROR',
    });
  });
});

describe('transfers', () => {
  it('moves the money and converts it to the receiving currency', () => {
    const db = setup();
    const result = db.createTransfer({
      fromAccountId: '10001001',
      toAccountId: '10001002',
      amount: 50_000,
    });

    expect(result).toEqual({
      ok: true,
      value: {
        id: 'transfer-1',
        fromAccountId: '10001001',
        toAccountId: '10001002',
        fromCurrency: 'EUR',
        toCurrency: 'SEK',
        amountSent: 50_000,
        amountReceived: 561_600,
        createdAt: fixedNow.toISOString(),
      },
    });
    expect(balanceOf(db, '10001001')).toBe(1_195_000);
    expect(balanceOf(db, '10001002')).toBe(5_391_600);
  });

  it('allows sending the whole balance', () => {
    const db = setup();
    db.createTransfer({ fromAccountId: '10001001', toAccountId: '10001002', amount: 1_245_000 });
    expect(balanceOf(db, '10001001')).toBe(0);
  });

  it.each([
    [{ fromAccountId: '10001001', toAccountId: '10001001', amount: 100 }, 'SAME_ACCOUNT'],
    [{ fromAccountId: '10001001', toAccountId: '99999999', amount: 100 }, 'ACCOUNT_NOT_FOUND'],
    [
      { fromAccountId: '10001001', toAccountId: '10001002', amount: 1_245_001 },
      'INSUFFICIENT_FUNDS',
    ],
    [{ fromAccountId: '10001001', toAccountId: '10001002', amount: 0 }, 'VALIDATION_ERROR'],
    [{ fromAccountId: '10001001', toAccountId: '10001002', amount: 1.5 }, 'VALIDATION_ERROR'],
  ])('rejects %j with %s and changes nothing', (request, code) => {
    const db = setup();
    expect(db.createTransfer(request)).toEqual({ ok: false, code });
    expect(db.listAccounts()).toEqual(createSeed().accounts);
    expect(db.listTransfers()).toEqual([]);
  });

  it('lists the newest transfer first', () => {
    const db = setup();
    db.createTransfer({ fromAccountId: '10001001', toAccountId: '10001002', amount: 100 });
    db.createTransfer({ fromAccountId: '10001002', toAccountId: '10001001', amount: 200 });
    expect(db.listTransfers().map((transfer) => transfer.id)).toEqual(['transfer-2', 'transfer-1']);
  });
});
