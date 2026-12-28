/** "copper-kettle-subscribers-2026-12-12.csv", with the seller's own day. */
export function subscribersFileName(storeSlug: string, today: Date): string {
  const twoDigits = (value: number) => String(value).padStart(2, "0");
  const day = [today.getFullYear(), twoDigits(today.getMonth() + 1), twoDigits(today.getDate())];
  return `${storeSlug}-subscribers-${day.join("-")}.csv`;
}
