import { couponStatus } from "@/app/helpers/dashboard/couponStatus";
import type { VendorWriteProblem } from "@/app/helpers/dashboard/vendorWriteProblem";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { isolate } from "@/app/helpers/global/isolate";
import type { Coupon, CouponDiscount } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

/*
  The texts of a coupon (build notes 20). A coupon's day is a day in the time
  zone of the seller's browser (DECISIONS.md), so the caller passes the zone.
*/

export type CouponClock = { locale: Locale; now: string; timeZone: string };

/** Too long for one line in the list and on the ticket; a usual code has up to about 12 characters. */
export function isLongCouponCode(code: string): boolean {
  return code.length > 13;
}

/** "10%" or "$20.00". */
export function couponValue(coupon: CouponDiscount, locale: Locale): string {
  return coupon.type === "percentage"
    ? `${formatNumber(coupon.percent_bps / 100, locale)}%`
    : formatMoney(coupon.amount_cents, locale);
}

function yearOf(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("en", { year: "numeric", timeZone }).format(new Date(iso));
}

function formatDay(iso: string, { locale, timeZone }: CouponClock, withYear: boolean): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: withYear ? "numeric" : undefined,
    numberingSystem: "latn",
    timeZone,
  }).format(new Date(iso));
}

/** "Dec 1", and "Jan 1, 2027" when it isn't this year. */
export function couponDay(iso: string, clock: CouponClock): string {
  const isThisYear = yearOf(iso, clock.timeZone) === yearOf(clock.now, clock.timeZone);
  return formatDay(iso, clock, !isThisYear);
}

/** "Any time", "From Dec 1", "Until Dec 31" or "Nov 20 to Dec 31". */
export function couponDates(
  { starts_at: start, expires_at: end }: Pick<Coupon, "starts_at" | "expires_at">,
  clock: CouponClock,
  t: Messages["coupons"]["dates"],
): string {
  if (start && end) {
    // Two days of the same year name it once: "Jan 1 to Jan 10, 2027".
    const sameYear = yearOf(start, clock.timeZone) === yearOf(end, clock.timeZone);
    return formatMessage(t.range, {
      from: sameYear ? formatDay(start, clock, false) : couponDay(start, clock),
      to: couponDay(end, clock),
    });
  }
  if (start) return formatMessage(t.from, { date: couponDay(start, clock) });
  if (end) return formatMessage(t.until, { date: couponDay(end, clock) });
  return t.any;
}

/** Why a coupon could not be turned on or off. */
export function couponNotChangedMessage(
  code: string,
  problem: VendorWriteProblem,
  t: Messages["coupons"]["toast"],
): string {
  const texts = {
    STALE: t.stale,
    GONE: t.alreadyDeleted,
    NOT_WRITABLE: t.notWritable,
    NO_ANSWER: t.noAnswer,
    FAILED: t.notChanged,
  };
  return formatMessage(texts[problem], { code: isolate(code) });
}

/** What turning the coupon on did: a coupon can be on and still not work. */
export function turnedOnMessage(
  coupon: Coupon,
  clock: CouponClock,
  storeWaiting: boolean,
  t: Messages["coupons"]["toast"],
): string {
  const code = isolate(coupon.code);
  const status = couponStatus(coupon, clock.now);
  if (status === "expired") return formatMessage(t.onExpired, { code });
  if (status === "limit_reached") return formatMessage(t.onLimitReached, { code });
  if (storeWaiting) return formatMessage(t.onWaiting, { code });
  if (status === "scheduled" && coupon.starts_at) {
    return formatMessage(t.onScheduled, { code, date: couponDay(coupon.starts_at, clock) });
  }
  return formatMessage(t.on, { code });
}
