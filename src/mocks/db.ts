import { convert } from '@/lib/fx';
import { createAccountRequestSchema, createTransferRequestSchema } from '@/lib/schemas';
import type {
  Account,
  ApiErrorCode,
  CreateAccountRequest,
  CreateTransferRequest,
  Result,
  Transfer,
} from '@/lib/types';
import type { Seed } from '@/mocks/seed';

const firstAccountNumber = 10_001_001;

type DbOptions = { now?: () => Date; createId?: () => string };

export function createDb(
  seed: Seed,
  { now = () => new Date(), createId = () => crypto.randomUUID() }: DbOptions = {},
) {
  let accounts = seed.accounts.map((account) => ({ ...account }));
  let transfers = seed.transfers.map((transfer) => ({ ...transfer }));
  let nextAccountNumber =
    Math.max(firstAccountNumber - 1, ...accounts.map((account) => Number(account.id))) + 1;

  function listAccounts(): Account[] {
    return accounts.map((account) => ({ ...account }));
  }

  function listTransfers(): Transfer[] {
    return transfers.map((transfer) => ({ ...transfer }));
  }

  function createAccount(request: CreateAccountRequest): Result<Account, ApiErrorCode> {
    if (!createAccountRequestSchema.safeParse(request).success) {
      return { ok: false, code: 'VALIDATION_ERROR' };
    }
    const account: Account = {
      id: String(nextAccountNumber),
      ownerId: request.ownerId,
      currency: request.currency,
      balance: 0,
    };
    nextAccountNumber += 1;
    accounts = [...accounts, account];
    return { ok: true, value: { ...account } };
  }

  function createTransfer(request: CreateTransferRequest): Result<Transfer, ApiErrorCode> {
    if (!createTransferRequestSchema.safeParse(request).success) {
      return { ok: false, code: 'VALIDATION_ERROR' };
    }
    if (request.fromAccountId === request.toAccountId) return { ok: false, code: 'SAME_ACCOUNT' };

    const fromAccount = accounts.find((account) => account.id === request.fromAccountId);
    const toAccount = accounts.find((account) => account.id === request.toAccountId);
    if (!fromAccount || !toAccount) return { ok: false, code: 'ACCOUNT_NOT_FOUND' };
    if (request.amount > fromAccount.balance) return { ok: false, code: 'INSUFFICIENT_FUNDS' };

    const transfer: Transfer = {
      id: createId(),
      fromAccountId: fromAccount.id,
      toAccountId: toAccount.id,
      fromCurrency: fromAccount.currency,
      toCurrency: toAccount.currency,
      amountSent: request.amount,
      amountReceived: convert(request.amount, fromAccount.currency, toAccount.currency),
      createdAt: now().toISOString(),
    };
    accounts = accounts.map((account) => {
      if (account.id === fromAccount.id)
        return { ...account, balance: account.balance - transfer.amountSent };
      if (account.id === toAccount.id)
        return { ...account, balance: account.balance + transfer.amountReceived };
      return account;
    });
    transfers = [transfer, ...transfers];
    return { ok: true, value: { ...transfer } };
  }

  return { listAccounts, listTransfers, createAccount, createTransfer };
}
