import type { Currency } from '@/lib/currencies';
import type { Account, Result } from '@/lib/types';

const centsPerUnit = 100;
const maxDecimals = 2;
const exampleAmount = 1250.5;
const firstDigitGroupPattern = /^[1-9]\d{0,2}$/;
const digitGroupPattern = /^\d{3}$/;
const digitsPattern = /^\d*$/;
const amountCharactersToDrop = /[^\d.,]/g;
export const nonBreakingSpace = '\u00a0';

export type AmountParseError = 'missing' | 'invalid' | 'tooManyDecimals' | 'notPositive';

export type ParsedAmount = Result<number, AmountParseError>;

export function keepAmountCharacters(input: string) {
  return input.replace(amountCharactersToDrop, '');
}

function numberSeparators(locale?: string) {
  const parts = new Intl.NumberFormat(locale).formatToParts(1_000_000.5);
  return {
    decimal: parts.find((part) => part.type === 'decimal')?.value ?? '.',
    group: parts.find((part) => part.type === 'group')?.value,
  };
}

function readWholeDigits(wholeText: string, group: string | undefined) {
  if (group === undefined || !wholeText.includes(group)) {
    return digitsPattern.test(wholeText) ? wholeText : null;
  }
  const [firstGroup = '', ...otherGroups] = wholeText.split(group);
  const isWellGrouped =
    firstDigitGroupPattern.test(firstGroup) &&
    otherGroups.every((digits) => digitGroupPattern.test(digits));
  return isWellGrouped ? [firstGroup, ...otherGroups].join('') : null;
}

export function parseAmount(input: string, locale?: string): ParsedAmount {
  const text = input.trim();
  if (text === '') return { ok: false, code: 'missing' };
  if (text.startsWith('-')) return { ok: false, code: 'notPositive' };

  const { decimal, group } = numberSeparators(locale);
  const [wholeText = '', decimalPart = '', ...extraParts] = text.split(decimal);
  const wholePart = readWholeDigits(wholeText, group);
  if (wholePart === null || !digitsPattern.test(decimalPart) || extraParts.length > 0) {
    return { ok: false, code: 'invalid' };
  }
  if (wholePart === '' && decimalPart === '') return { ok: false, code: 'invalid' };
  if (decimalPart.length > maxDecimals) return { ok: false, code: 'tooManyDecimals' };

  const value =
    Number(wholePart || '0') * centsPerUnit + Number(decimalPart.padEnd(maxDecimals, '0'));
  if (value === 0) return { ok: false, code: 'notPositive' };
  return { ok: true, value };
}

export function formatAmountExample(locale?: string) {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: maxDecimals,
    maximumFractionDigits: maxDecimals,
  }).format(exampleAmount);
}

export function formatMoney(amount: number, currency: Currency, locale?: string) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(
    amount / centsPerUnit,
  );
}

export function formatAccountLabel(account: Pick<Account, 'id' | 'currency'>) {
  return `${account.currency}${nonBreakingSpace}••${account.id.slice(-4)}`;
}
