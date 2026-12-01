import type { Currency } from '@/lib/currencies';
import { exchangeRate } from '@/lib/fx';

const rateDecimals = 4;

export function formatRate(from: Currency, to: Currency, locale?: string) {
  const rate = new Intl.NumberFormat(locale, {
    minimumFractionDigits: rateDecimals,
    maximumFractionDigits: rateDecimals,
  }).format(exchangeRate(from, to));
  return `1 ${from} = ${rate} ${to}`;
}

export function formatDateTime(isoDate: string, locale?: string) {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoDate));
}
