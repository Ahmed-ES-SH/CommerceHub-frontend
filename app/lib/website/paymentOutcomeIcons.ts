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
import type { PaymentOutcome } from "@/app/helpers/website/paymentOutcome";

/* Each outcome has its own sign, so the state never depends on colour alone. */
export const PAYMENT_OUTCOME_ICONS: Record<PaymentOutcome, LucideIcon> = {
  confirmed: Check,
  confirming: LoaderCircle,
  takingLonger: Clock,
  notPaid: CreditCard,
  expired: Hourglass,
  cancelled: CircleSlash,
  alreadyPaid: CircleCheck,
  refunding: RotateCcw,
  refunded: BadgeCheck,
  refundFailed: CircleAlert,
};
