import { describe, expect, it } from 'vitest';

import { ApiError, errorMessage } from '@/lib/errors';

describe('errorMessage', () => {
  it('maps API error codes to messages and anything else to the generic message', () => {
    expect(errorMessage(new ApiError('INSUFFICIENT_FUNDS'))).toBe('Not enough money.');
    expect(errorMessage(new Error('network down'))).toBe('Something went wrong. Please try again.');
  });
});
