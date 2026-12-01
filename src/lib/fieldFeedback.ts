export type FieldVisit = 'untouched' | 'edited' | 'left';

export type FieldEvent = 'edit' | 'blur';

export function nextFieldVisit(visit: FieldVisit, event: FieldEvent): FieldVisit {
  if (event === 'edit') return visit === 'untouched' ? 'edited' : visit;
  return visit === 'edited' ? 'left' : visit;
}

type VisibleFieldErrorInput = {
  error: string | undefined;
  visit: FieldVisit;
  isSubmitted: boolean;
  isLive?: boolean;
};

export function visibleFieldError({
  error,
  visit,
  isSubmitted,
  isLive = false,
}: VisibleFieldErrorInput) {
  return isLive || isSubmitted || visit === 'left' ? error : undefined;
}
