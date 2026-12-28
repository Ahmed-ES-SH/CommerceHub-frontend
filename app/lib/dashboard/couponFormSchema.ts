import { z } from "zod";
import { isDay } from "@/app/helpers/dashboard/couponDays";
import {
  isAmountAboveZero,
  MAX_COUPON_CENTS,
  MAX_USAGE_LIMIT,
  readPercentBps,
  readUsageLimit,
} from "@/app/helpers/dashboard/couponFormInput";

/*
  The coupon form (build notes 20, the table of messages). The percentage and
  the limit keep the typed text, so they are never turned into a float.
*/

const COUPON_CODE_MAX = 40;
const CODE_PATTERN = new RegExp(`^[A-Z0-9_-]{3,${COUPON_CODE_MAX}}$`);

/** True for a saved code: 3 to 40 capitals, numbers, - or _. */
export function isCouponCode(code: string): boolean {
  return CODE_PATTERN.test(code);
}

/** A date that is only partly filled in: the browser hands over no text for it. */
export const UNREADABLE_DAY = "unreadable";

const cents = z.union([z.number(), z.nan()]).nullable();
/** Null is the saved day, which depends on the time zone; "" is no date. */
const day = z.string().nullable();

const couponFormShape = z.object({
  code: z.string(),
  type: z.enum(["percentage", "fixed"]),
  percent: z.string(),
  amountCents: cents,
  minSubtotalCents: cents,
  startDay: day,
  endDay: day,
  usageLimit: z.string(),
  isActive: z.boolean(),
});

export type CouponFormValues = z.infer<typeof couponFormShape>;

export type CouponFormMessages = {
  code: string;
  percent: string;
  amount: string;
  amountMax: string;
  minimum: string;
  day: string;
  endBeforeStart: string;
  limit: string;
  limitMax: string;
  limitTooLow: (usedCount: number) => string;
};

export type CouponFormSaved = {
  isNew: boolean;
  usedCount: number;
  /** The saved days in the browser's time zone, or "". */
  startDay: string;
  endDay: string;
};

type Problem = [field: keyof CouponFormValues, message: string];

function dayProblems(values: CouponFormValues, messages: CouponFormMessages, saved: CouponFormSaved): Problem[] {
  const start = values.startDay ?? saved.startDay;
  const end = values.endDay ?? saved.endDay;
  const problems: Problem[] = [];
  if (start && !isDay(start)) problems.push(["startDay", messages.day]);
  if (end && !isDay(end)) problems.push(["endDay", messages.day]);
  // The end counts until its last moment, so a coupon for one day is fine.
  if (problems.length === 0 && start && end && end < start) {
    problems.push(["endDay", messages.endBeforeStart]);
  }
  return problems;
}

function amountProblem(cents: number | null, messages: CouponFormMessages): string | null {
  if (!isAmountAboveZero(cents)) return messages.amount;
  return cents > MAX_COUPON_CENTS ? messages.amountMax : null;
}

function limitProblem(text: string, messages: CouponFormMessages, saved: CouponFormSaved): string | null {
  const limit = readUsageLimit(text);
  if (limit === null) return null;
  if (Number.isNaN(limit)) return messages.limit;
  if (limit > MAX_USAGE_LIMIT) return messages.limitMax;
  return limit < saved.usedCount ? messages.limitTooLow(saved.usedCount) : null;
}

export function couponFormSchema(messages: CouponFormMessages, saved: CouponFormSaved) {
  return couponFormShape.superRefine((values, context) => {
    const problems: Problem[] = [];
    // A saved code can't be changed, so an old one is never refused here.
    if (saved.isNew && !isCouponCode(values.code)) problems.push(["code", messages.code]);
    if (values.type === "percentage" && readPercentBps(values.percent) === null) {
      problems.push(["percent", messages.percent]);
    }
    const amount = values.type === "fixed" ? amountProblem(values.amountCents, messages) : null;
    if (amount) problems.push(["amountCents", amount]);
    if (Number.isNaN(values.minSubtotalCents)) {
      problems.push(["minSubtotalCents", messages.minimum]);
    } else if ((values.minSubtotalCents ?? 0) > MAX_COUPON_CENTS) {
      problems.push(["minSubtotalCents", messages.amountMax]);
    }
    problems.push(...dayProblems(values, messages, saved));
    const limit = limitProblem(values.usageLimit, messages, saved);
    if (limit) problems.push(["usageLimit", limit]);

    for (const [field, message] of problems) {
      context.addIssue({ code: "custom", path: [field], message });
    }
  });
}
