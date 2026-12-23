/** The store id in an address, or null when it can name no store: only a safe positive whole number can. */
export function adminStoreId(value: string): number | null {
  if (!/^[1-9]\d*$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
}
