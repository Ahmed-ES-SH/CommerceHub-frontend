import type { PaymentFailure, QuoteFailure } from "@/app/helpers/website/checkoutFailures";
import type { CartItem } from "@/app/lib/global/cartTypes";

/** What keeps the shopper from paying for the bag on screen, and what the page says about it. */
export type CheckoutProblem =
  | { kind: "soldOut" }
  | {
      kind: "stock";
      productName: string;
      available: number;
      /** The stock ran out while the shopper was paying, so the page says that nothing was charged. */
      triedToPay: boolean;
    }
  /** The stock ran out while the shopper was paying, and the bag doesn't show how much is left. */
  | { kind: "stockLost"; productName: string | null }
  | { kind: "alreadyPaid" }
  | { kind: "demoReadOnly" }
  | { kind: "payment" }
  | { kind: "paymentWait"; seconds: number }
  | { kind: "total" }
  | { kind: "totalWait"; seconds: number };

function stockLostProblem(items: readonly CartItem[], lostIds: string[]): CheckoutProblem {
  const short = items.find((item) => item.available > 0 && item.available < item.quantity);
  if (short) {
    return { kind: "stock", productName: short.productName, available: short.available, triedToPay: true };
  }
  const lost = items.find((item) => lostIds.includes(item.variantId));
  return { kind: "stockLost", productName: lost?.productName ?? null };
}

function stockProblem(items: readonly CartItem[]): CheckoutProblem | null {
  if (items.some((item) => item.available <= 0)) return { kind: "soldOut" };
  const short = items.find((item) => item.available < item.quantity);
  if (!short) return null;
  return { kind: "stock", productName: short.productName, available: short.available, triedToPay: false };
}

function paymentProblem(failure: PaymentFailure | null): CheckoutProblem | null {
  if (failure?.kind === "tooMany") return { kind: "paymentWait", seconds: failure.seconds };
  if (failure?.kind === "payment") return { kind: "payment" };
  if (failure?.kind === "demoReadOnly") return { kind: "demoReadOnly" };
  // Refused fields say it themselves. One that the form doesn't have needs the general message.
  if (failure?.kind === "address" && failure.hasUnknownField) return { kind: "payment" };
  return null;
}

function totalProblem(failure: QuoteFailure | null): CheckoutProblem | null {
  if (failure?.kind === "tooMany") return { kind: "totalWait", seconds: failure.seconds };
  return failure?.kind === "failed" ? { kind: "total" } : null;
}

/** The problem the page tells the shopper about, the first one that applies. */
export function checkoutProblemOf({
  items,
  paymentFailure,
  quoteFailure,
}: {
  items: readonly CartItem[];
  paymentFailure: PaymentFailure | null;
  quoteFailure: QuoteFailure | null;
}): CheckoutProblem | null {
  if (paymentFailure?.kind === "alreadyPaid") return { kind: "alreadyPaid" };
  if (paymentFailure?.kind === "stock") return stockLostProblem(items, paymentFailure.variantIds);
  return stockProblem(items) ?? paymentProblem(paymentFailure) ?? totalProblem(quoteFailure);
}
