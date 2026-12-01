import type { Account, Transfer } from '@/lib/types';

export type Seed = { accounts: Account[]; transfers: Transfer[] };

export function createSeed(): Seed {
  return {
    accounts: [
      { id: '10001001', ownerId: 101, currency: 'EUR', balance: 1_245_000 },
      { id: '10001002', ownerId: 102, currency: 'SEK', balance: 4_830_000 },
      { id: '10001003', ownerId: 103, currency: 'GBP', balance: 320_000 },
    ],
    transfers: [],
  };
}
