import type { RefundCase } from "@/app/helpers/dashboard/refundCase";

type AutomaticRefundTexts = {
  sentBack: string;
  beingSentBack: string;
  automaticRefundFailed: string;
  notSentBack: string;
};

/**
  How far an automatic refund is. Only a payment that was refunded reads as
  sent back, and only one that is still being asked for as on its way. A stopped
  refund has its own words, so the caller takes it first.
*/
export function automaticRefundText(refund: Exclude<RefundCase, "stopped">, texts: AutomaticRefundTexts): string {
  switch (refund) {
    case "refunded":
      return texts.sentBack;
    case "requested":
      return texts.beingSentBack;
    case "failed":
      return texts.automaticRefundFailed;
    case "unknown":
      return texts.notSentBack;
  }
}
