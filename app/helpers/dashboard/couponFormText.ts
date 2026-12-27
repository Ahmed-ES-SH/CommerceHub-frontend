import { MAX_COUPON_CENTS, MAX_USAGE_LIMIT } from "@/app/helpers/dashboard/couponFormInput";
import { couponStatus } from "@/app/helpers/dashboard/couponStatus";
import { couponDay, type CouponClock } from "@/app/helpers/dashboard/couponText";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import type { CouponFormMessages } from "@/app/lib/dashboard/couponFormSchema";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

/*
  The sentences of the coupon form that follow the fields while the seller
  types (build notes 20). `timing` is the form as it stands, not as saved.
*/

type FormTexts = Messages["couponForm"];
type CouponTiming = Parameters<typeof couponStatus>[0];

export function couponFormMessages(t: FormTexts["errors"], locale: Locale): CouponFormMessages {
  return {
    code: t.code,
    percent: t.percent,
    amount: formatMessage(t.amount, { zero: isolate(formatMoney(0, locale)) }),
    amountMax: formatMessage(t.amountMax, { max: isolate(formatMoney(MAX_COUPON_CENTS, locale)) }),
    minimum: t.minimum,
    day: t.day,
    endBeforeStart: t.endBeforeStart,
    limit: t.limit,
    limitMax: formatMessage(t.limitMax, { max: formatNumber(MAX_USAGE_LIMIT, locale) }),
    limitTooLow: (usedCount) => formatPlural(t.limitTooLow, usedCount, locale),
  };
}

/** Under the switch: what the coupon would do with these settings. */
export function couponSwitchHint(
  timing: CouponTiming,
  clock: CouponClock,
  storeWaiting: boolean,
  t: FormTexts["switch"],
): string {
  const status = couponStatus(timing, clock.now);
  if (status === "off") return t.off;
  if (status === "expired") return t.expired;
  if (status === "limit_reached") return t.limitReached;
  if (storeWaiting) return t.waiting;
  if (status === "scheduled" && timing.starts_at) {
    return formatMessage(t.scheduled, { date: couponDay(timing.starts_at, clock) });
  }
  return t.now;
}

/** The date fields' hint in the seller's time zone. */
export function couponDateHint(clock: CouponClock, t: FormTexts["rules"]): string {
  const zone =
    new Intl.DateTimeFormat(clock.locale, {
      timeZone: clock.timeZone,
      timeZoneName: "shortGeneric",
      numberingSystem: "latn",
    })
      .formatToParts(new Date(clock.now))
      .find((part) => part.type === "timeZoneName")?.value ?? clock.timeZone;
  return formatMessage(t.dateHint, { zone });
}

/** In the bar of a new coupon: when shoppers can use it. */
export function newCouponBarText(
  timing: CouponTiming,
  clock: CouponClock,
  storeWaiting: boolean,
  t: FormTexts["bar"],
): string {
  const status = couponStatus(timing, clock.now);
  if (status === "off") return t.newOff;
  if (status === "expired") return t.newExpired;
  if (storeWaiting) return t.newWaiting;
  if (status === "scheduled" && timing.starts_at) {
    return formatMessage(t.newScheduled, { date: couponDay(timing.starts_at, clock) });
  }
  return t.newNow;
}

/** "4 used so far, 46 left." */
export function couponUsesText(
  usedCount: number,
  limit: number | null,
  locale: Locale,
  t: FormTexts["rules"],
): string {
  const used = formatPlural(t.usedSoFar, usedCount, locale);
  if (limit === null) return formatMessage(t.usesNoLimit, { used });
  const left = formatPlural(t.left, Math.max(0, limit - usedCount), locale);
  return formatMessage(t.uses, { used, left });
}
