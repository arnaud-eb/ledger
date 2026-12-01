import { describe, expect, it } from 'vitest';

import { convert, exchangeRate } from '@/lib/fx';

describe('convert', () => {
  it('converts from EUR with the EUR rate', () => {
    expect(convert(50_000, 'EUR', 'SEK')).toBe(561_600);
  });

  it('converts to EUR and rounds to the cent', () => {
    expect(convert(224_000, 'SEK', 'EUR')).toBe(19_943);
  });

  it('converts between two non-EUR currencies in one step, rounding only once', () => {
    expect(convert(123_456, 'SEK', 'GBP')).toBe(9_177);
  });

  it('keeps the amount when both currencies are the same', () => {
    expect(convert(12_345, 'DKK', 'DKK')).toBe(12_345);
  });

  it('rounds half up', () => {
    expect(convert(5_000, 'EUR', 'GBP')).toBe(4_175);
    expect(convert(851, 'EUR', 'GBP')).toBe(710);
  });
});

describe('exchangeRate', () => {
  it('goes through EUR for two non-EUR currencies', () => {
    expect(exchangeRate('SEK', 'GBP')).toBeCloseTo(0.0743, 4);
  });
});
