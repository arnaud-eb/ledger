import { describe, expect, it } from 'vitest';

import { formatAmountExample, keepAmountCharacters, parseAmount } from '@/lib/money';

describe('parseAmount', () => {
  it.each([
    ['en-US', '500', 50_000],
    ['en-US', '500.05', 50_005],
    ['en-US', '.5', 50],
    ['en-US', '5.', 500],
    ['en-US', ' 7 ', 700],
    ['en-US', '1,500', 150_000],
    ['en-US', '12,450.00', 1_245_000],
    ['en-US', '1,234,567.89', 123_456_789],
    ['de-DE', '500,5', 50_050],
    ['de-DE', '0,01', 1],
    ['de-DE', '1.500', 150_000],
    ['de-DE', '12.450,00', 1_245_000],
    ['sv-SE', '1500,50', 150_050],
  ])('reads %s %j as %i cents', (locale, input, cents) => {
    expect(parseAmount(input, locale)).toEqual({ ok: true, value: cents });
  });

  it.each([
    ['en-US', '1,5'],
    ['en-US', '0,500'],
    ['en-US', '1,00,000'],
    ['en-US', '12,45.00'],
    ['en-US', '10.5.5'],
    ['en-US', '12.450,00'],
    ['de-DE', '1.5'],
    ['de-DE', '12,450.00'],
    ['sv-SE', '1.5'],
    ['en-US', ','],
    ['en-US', '.'],
    ['en-US', '1e3'],
  ])('rejects %s %j as invalid', (locale, input) => {
    expect(parseAmount(input, locale)).toEqual({ ok: false, code: 'invalid' });
  });

  it.each([
    ['en-US', '1.234'],
    ['de-DE', '1,234'],
  ])('rejects %s %j as too many decimals', (locale, input) => {
    expect(parseAmount(input, locale)).toEqual({ ok: false, code: 'tooManyDecimals' });
  });

  it('asks for an amount when nothing is typed', () => {
    expect(parseAmount('  ', 'en-US')).toEqual({ ok: false, code: 'missing' });
  });

  it.each(['0.00', '-5'])('rejects %j as not more than 0', (input) => {
    expect(parseAmount(input, 'en-US')).toEqual({ ok: false, code: 'notPositive' });
  });

  it.each([
    ['en-US', 1_245_000],
    ['de-DE', 1_245_000],
    ['fr-FR', 1_245_000],
    ['sv-SE', 123_456_789],
  ])('reads back an amount formatted in %s after typing cleanup', (locale, cents) => {
    const formatted = new Intl.NumberFormat(locale, { minimumFractionDigits: 2 }).format(
      cents / 100,
    );
    expect(parseAmount(keepAmountCharacters(formatted), locale)).toEqual({
      ok: true,
      value: cents,
    });
  });
});

describe('formatAmountExample', () => {
  it('shows an example amount in the locale format', () => {
    expect(formatAmountExample('en-US')).toBe('1,250.50');
    expect(formatAmountExample('de-DE')).toBe('1.250,50');
  });
});

describe('keepAmountCharacters', () => {
  it('keeps only digits and decimal separators as the user types', () => {
    expect(keepAmountCharacters('-1 2a3,4.5€')).toBe('123,4.5');
  });
});
