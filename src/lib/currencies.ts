export const currencies = ['EUR', 'GBP', 'SEK', 'DKK'] as const;

export type Currency = (typeof currencies)[number];
