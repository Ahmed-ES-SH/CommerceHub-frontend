/*
  Parses and formats USD inputs for MoneyField in integer cents without
  floating-point rounding drift. Accepts Western digits (0-9) only.
*/

const PLAIN_PATTERN = /^(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/;
/** Commas may only group thousands: without this "12,50" would be read as $1,250. */
const GROUPED_PATTERN = /^[1-9]\d{0,2}(?:,\d{3})+(?:\.\d{1,2})?$/;

export function parseMoneyCents(raw: string): number | null {
  const text = raw.trim();
  if (!PLAIN_PATTERN.test(text) && !GROUPED_PATTERN.test(text)) return null;
  const [wholePart, fracPart = ""] = text.replaceAll(",", "").split(".");
  const cents = Number(wholePart || "0") * 100 + Number(fracPart.padEnd(2, "0"));
  return Number.isSafeInteger(cents) ? cents : null;
}

export function formatMoneyInput(cents: number | null | undefined): string {
  if (cents === null || cents === undefined || !Number.isFinite(cents)) return "";
  return (cents / 100).toFixed(2);
}
