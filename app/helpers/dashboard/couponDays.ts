/*
  A coupon's days (DECISIONS.md): the seller picks whole days in the time zone
  of the browser, and the API keeps exact moments in UTC. The two functions
  that make a moment read the browser's clock, so they run only after the
  seller picked a day, never while the server prepares the page.
*/

/** A day as a date field holds it: "2026-12-31". */
const DAY_PATTERN = /^([2-9]\d{3})-(\d{2})-(\d{2})$/;

export function isDay(text: string): boolean {
  return DAY_PATTERN.test(text);
}

/** The day of a moment in a time zone, the way a date field holds it. */
export function dayOfMoment(iso: string, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone,
  }).formatToParts(new Date(iso));
  const part = (type: "year" | "month" | "day") => parts.find((each) => each.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

/** Midnight can be missing on the day the clocks change; Date then gives the first moment there is. */
function startOfDay(day: string, daysLater = 0): Date {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date + daysLater);
}

export function firstMomentOf(day: string): string {
  return startOfDay(day).toISOString();
}

/** The whole day counts, also one of 23 or 25 hours. */
export function lastMomentOf(day: string): string {
  return new Date(startOfDay(day, 1).getTime() - 1).toISOString();
}
