import type { CartAnswer } from "@/app/lib/global/shopperCart/cartRequests";
import type { AddOutcome, ChangeOutcome } from "@/app/lib/global/shopperCart/shopperCartTypes";

/*
  What an answer says about the one line that was sent. The same answer can
  hold adjustments of other lines, so only the line's own is read.
*/

export function addOutcome(answer: CartAnswer, variantId: number): AddOutcome {
  if (answer.kind !== "cart") return { kind: "failed" };
  const adjustment = answer.cart.adjustments.find((entry) => entry.variantId === String(variantId));
  if (!adjustment) return { kind: "added" };
  switch (adjustment.type) {
    case "quantity_reduced":
      return { kind: "limited", quantity: adjustment.to };
    case "removed_unavailable":
      return { kind: "soldOut" };
    case "removed_store_unavailable":
      return { kind: "storeClosed" };
  }
}

export function changeOutcome(answer: CartAnswer, variantId: number): ChangeOutcome {
  if (answer.kind === "failed") return { kind: "failed" };
  if (answer.kind === "refused") {
    // A closed store is a 404 too, so the codes come before the status.
    if (answer.code === "STORE_UNAVAILABLE") return { kind: "storeClosed" };
    if (answer.code === "INSUFFICIENT_STOCK") return { kind: "soldOut" };
    return { kind: answer.status === 404 ? "notSold" : "failed" };
  }
  const reduced = answer.cart.adjustments.find(
    (entry) => entry.variantId === String(variantId) && entry.type === "quantity_reduced",
  );
  return reduced ? { kind: "limited", quantity: reduced.to } : { kind: "saved" };
}
