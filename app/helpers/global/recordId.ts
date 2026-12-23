/** The record id in an address, or null when it can name no record: only a safe positive whole number can. */
export function recordId(value: string): number | null {
  if (!/^[1-9]\d*$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
}
