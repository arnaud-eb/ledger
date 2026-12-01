import type { Currency } from '@/lib/currencies';
import { exchangeRate } from '@/lib/fx';
import { formatAccountLabel, formatMoney, nonBreakingSpace } from '@/lib/money';
import type { Account, Transfer } from '@/lib/types';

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

export function formatTransferSent(transfer: Transfer, locale?: string) {
  const amount = formatMoney(transfer.amountSent, transfer.fromCurrency, locale);
  const recipient = formatAccountLabel({ id: transfer.toAccountId, currency: transfer.toCurrency });
  return `${amount} sent to ${recipient}`;
}

export function formatAccountOption(account: Account, locale?: string) {
  return `${formatAccountLabel(account)} · Owner ${account.ownerId} · ${formatMoney(account.balance, account.currency, locale)}`;
}

export function formatTransferRoute(transfer: Transfer) {
  const from = formatAccountLabel({ id: transfer.fromAccountId, currency: transfer.fromCurrency });
  const to = formatAccountLabel({ id: transfer.toAccountId, currency: transfer.toCurrency });
  return `${from}${nonBreakingSpace}→ ${to}`;
}
