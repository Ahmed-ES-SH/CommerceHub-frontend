import type { PaymentStatus } from "@/app/lib/global/orderTypes";

type AutomaticRefundTexts = { sentBack: string; beingSentBack: string; notSentBack: string };

/**
  How far an automatic refund is. Only a payment that was refunded reads as
  sent back: the refund can still be on its way, or have failed, while its
  alert is open.
*/
export function automaticRefundText(payment: PaymentStatus, texts: AutomaticRefundTexts): string {
  if (payment === "refunded") return texts.sentBack;
  return payment === "refund_pending" ? texts.beingSentBack : texts.notSentBack;
}
