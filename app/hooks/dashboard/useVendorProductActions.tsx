"use client";

import { useState } from "react";
import { archiveVendorProduct } from "@/app/helpers/dashboard/archiveVendorProduct";
import { deleteVendorProduct } from "@/app/helpers/dashboard/deleteVendorProduct";
import { nominateVendorProduct } from "@/app/helpers/dashboard/nominateVendorProduct";
import type { ProductChange } from "@/app/helpers/dashboard/vendorProductsView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";

export type ProductDialogKind = "archive" | "delete" | "inOrders" | "nominate";

/** `open` is apart from the rest, so the dialog keeps its words while it closes. */
type DialogState = { kind: ProductDialogKind; product: VendorProductSummary; open: boolean };

const archive = {
  run: archiveVendorProduct,
  toast: "archived",
  change: { removal: "archived" },
} as const;

/** What each dialog asks the server, and the message and the row after a yes. */
const ACTIONS = {
  archive,
  inOrders: archive,
  delete: { run: deleteVendorProduct, toast: "deleted", change: { removal: "deleted" } },
  nominate: {
    run: nominateVendorProduct,
    toast: "nominated",
    change: { featured_status: "nominated" },
  },
} as const;

/*
  The archive, delete and nominate dialogs of the products page. A row changes only
  after the helper answered, a failed answer keeps the dialog open with its
  message, and a product that past orders hold turns the delete dialog into
  the "archive instead" one (build notes 5).
*/
export function useVendorProductActions({
  scenario,
  onChange,
}: {
  scenario: string;
  onChange: (id: string, change: ProductChange) => void;
}) {
  const t = useTranslation("vendorProducts.toast");
  const { showToast } = useToast();
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<"failed" | "changed" | null>(null);

  function openDialog(kind: ProductDialogKind, product: VendorProductSummary) {
    setProblem(null);
    setDialog({ kind, product, open: true });
  }

  function closeDialog() {
    if (busy) return;
    setDialog((current) => current && { ...current, open: false });
  }

  async function confirm() {
    if (!dialog) return;
    const { kind, product } = dialog;
    setBusy(true);
    setProblem(null);
    const action = ACTIONS[kind];
    const result = await action.run(product, scenario);
    setBusy(false);

    if (result.ok) {
      onChange(product.id, action.change);
      // The name may be in the other script; the isolate keeps the sentence's order.
      showToast(formatMessage(t[action.toast], { name: isolate(product.name) }), null);
      setDialog({ kind, product, open: false });
    } else if (result.code === "PRODUCT_IN_ORDERS") {
      setDialog({ kind: "inOrders", product, open: true });
    } else {
      setProblem(result.code === "ILLEGAL_TRANSITION" ? "changed" : "failed");
    }
  }

  return { dialog, busy, problem, openDialog, closeDialog, confirm };
}
