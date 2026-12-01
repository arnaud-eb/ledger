import { scaledRatesPerEuro, type Currency } from '@/lib/currencies';

export function convert(amount: number, from: Currency, to: Currency) {
  if (from === to) return amount;
  const numerator = BigInt(amount) * BigInt(scaledRatesPerEuro[to]);
  const denominator = BigInt(scaledRatesPerEuro[from]);
  const roundedHalfUp = (2n * numerator + denominator) / (2n * denominator);
  return Number(roundedHalfUp);
}

export function exchangeRate(from: Currency, to: Currency) {
  return scaledRatesPerEuro[to] / scaledRatesPerEuro[from];
}
