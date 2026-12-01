export const currencies = ['EUR', 'GBP', 'SEK', 'DKK'] as const;

export type Currency = (typeof currencies)[number];

export function isCurrency(value: string): value is Currency {
  return currencies.some((currency) => currency === value);
}

export const currencyNames: Record<Currency, string> = {
  EUR: 'Euro',
  GBP: 'British pound',
  SEK: 'Swedish krona',
  DKK: 'Danish krone',
};

export const scaledRatesPerEuro: Record<Currency, number> = {
  EUR: 10_000,
  GBP: 8_349,
  SEK: 112_320,
  DKK: 74_736,
};
