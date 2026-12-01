import { describe, expect, it } from 'vitest';

import {
  nextFieldVisit,
  visibleFieldError,
  type FieldEvent,
  type FieldVisit,
} from '@/lib/fieldFeedback';

function visitAfter(events: FieldEvent[]) {
  return events.reduce<FieldVisit>(nextFieldVisit, 'untouched');
}

describe('visibleFieldError', () => {
  const error = 'Enter an amount.';

  it.each([
    ['opening the dialog', []],
    ['leaving the field without editing it', ['blur']],
    ['typing the first time', ['edit']],
  ] as const)('hides the error after %s', (_name, events) => {
    expect(visibleFieldError({ error, visit: visitAfter([...events]), isSubmitted: false })).toBe(
      undefined,
    );
  });

  it('shows the error once the user leaves an edited field, then keeps it live', () => {
    expect(
      visibleFieldError({ error, visit: visitAfter(['edit', 'blur']), isSubmitted: false }),
    ).toBe(error);
    expect(
      visibleFieldError({ error, visit: visitAfter(['edit', 'blur', 'edit']), isSubmitted: false }),
    ).toBe(error);
  });

  it('shows every error after submit', () => {
    expect(visibleFieldError({ error, visit: 'untouched', isSubmitted: true })).toBe(error);
  });

  it('shows a live error at once, even while typing the first time', () => {
    expect(
      visibleFieldError({ error, visit: visitAfter(['edit']), isSubmitted: false, isLive: true }),
    ).toBe(error);
  });
});
