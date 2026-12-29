/**
  The filter value of the address, when it names one the API knows. A value
  the API does not know falls back to no filter at all, the way the search
  page falls back on an unknown word.
*/
export function filterValue<T extends string>(
  requested: string | undefined,
  allowed: readonly T[],
): T | null {
  return allowed.find((item) => item === requested) ?? null;
}
