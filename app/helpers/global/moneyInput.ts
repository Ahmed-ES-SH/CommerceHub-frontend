/*
  Parses and formats USD inputs for MoneyField in integer cents without
  floating-point rounding drift. Accepts Western digits (0-9) only.
*/

const MONEY_PATTERN = /^(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/;

export function parseMoneyCents(raw: string): number | null {
  const cleaned = raw.trim().replaceAll(",", "");
  if (!cleaned || !MONEY_PATTERN.test(cleaned)) return null;
  const [wholePart = "0", fracPart = ""] = cleaned.split(".");
  const cents = Number(wholePart || "0") * 100 + Number(fracPart.padEnd(2, "0"));
  return Number.isSafeInteger(cents) ? cents : null;
}

export function formatMoneyInput(cents: number | null | undefined): string {
  if (cents === null || cents === undefined || !Number.isFinite(cents)) return "";
  return (cents / 100).toFixed(2);
}
