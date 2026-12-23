import {
  BadgeCheck,
  Check,
  CircleAlert,
  CircleCheck,
  CircleSlash,
  Clock,
  CreditCard,
  Hourglass,
  LoaderCircle,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";
import type { PaymentView } from "@/app/helpers/website/paymentOutcome";

/* Each state has its own sign, so it never depends on colour alone. */
export const PAYMENT_VIEW_ICONS: Record<PaymentView, LucideIcon> = {
  confirmed: Check,
  confirming: LoaderCircle,
  takingLonger: Clock,
  notPaid: CreditCard,
  notPayable: Hourglass,
  expired: Hourglass,
  cancelled: CircleSlash,
  alreadyPaid: CircleCheck,
  refunding: RotateCcw,
  refunded: BadgeCheck,
  refundFailed: CircleAlert,
};
