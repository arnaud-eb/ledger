import { describe, expect, it } from 'vitest';

import { keepAmountCharacters, parseAmount } from '@/lib/money';

describe('parseAmount', () => {
  it.each([
    ['500', 50_000],
    ['500,5', 50_050],
    ['500.05', 50_005],
    ['0,01', 1],
    [' 7 ', 700],
  ])('reads %j as %i cents', (input, cents) => {
    expect(parseAmount(input)).toEqual({ ok: true, value: cents });
  });

  it.each(['', '1.234,56', '1 000', ',', '1e3'])('rejects %j as invalid', (input) => {
    expect(parseAmount(input)).toEqual({ ok: false, code: 'invalid' });
  });

  it('rejects more than 2 decimals, so a thousands separator is never read as one', () => {
    expect(parseAmount('1,234')).toEqual({ ok: false, code: 'tooManyDecimals' });
  });

  it.each(['0,00', '-5'])('rejects %j as not more than 0', (input) => {
    expect(parseAmount(input)).toEqual({ ok: false, code: 'notPositive' });
  });
});

describe('keepAmountCharacters', () => {
  it('keeps only digits and decimal separators as the user types', () => {
    expect(keepAmountCharacters('-1 2a3,4.5€')).toBe('123,4.5');
  });
});
