import type { Currency } from '@/lib/currencies';
import type { Account, Result } from '@/lib/types';

const centsPerUnit = 100;
const maxDecimals = 2;
const amountCharactersToDrop = /[^\d.,]/g;
const amountPattern = /^(\d*)(?:[.,](\d*))?$/;
export const nonBreakingSpace = '\u00a0';

export type AmountParseError = 'invalid' | 'tooManyDecimals' | 'notPositive';

export type ParsedAmount = Result<number, AmountParseError>;

export function keepAmountCharacters(input: string) {
  return input.replace(amountCharactersToDrop, '');
}

export function parseAmount(input: string): ParsedAmount {
  const text = input.trim();
  if (text.startsWith('-')) return { ok: false, code: 'notPositive' };

  const match = amountPattern.exec(text);
  const wholePart = match?.[1] ?? '';
  const decimalPart = match?.[2] ?? '';
  if (!match || (wholePart === '' && decimalPart === '')) return { ok: false, code: 'invalid' };
  if (decimalPart.length > maxDecimals) return { ok: false, code: 'tooManyDecimals' };

  const value =
    Number(wholePart || '0') * centsPerUnit + Number(decimalPart.padEnd(maxDecimals, '0'));
  if (value === 0) return { ok: false, code: 'notPositive' };
  return { ok: true, value };
}

export function formatMoney(amount: number, currency: Currency, locale?: string) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(
    amount / centsPerUnit,
  );
}

export function formatAccountLabel(account: Pick<Account, 'id' | 'currency'>) {
  return `${account.currency}${nonBreakingSpace}••${account.id.slice(-4)}`;
}
