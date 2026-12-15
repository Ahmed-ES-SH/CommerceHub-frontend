import { CalendarDays, ChartPie, Check, Hourglass, Power, type LucideIcon } from "lucide-react";
import type { CouponStatus } from "@/app/lib/dashboard/couponTypes";

/** One icon per status, the same in the numbers and in the list. */
export const couponStatusIcons: Record<CouponStatus, LucideIcon> = {
  active: Check,
  scheduled: CalendarDays,
  limit_reached: ChartPie,
  expired: Hourglass,
  off: Power,
};
