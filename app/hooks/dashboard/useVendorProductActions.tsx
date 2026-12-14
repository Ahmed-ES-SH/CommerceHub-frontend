"use client";

import { useState } from "react";
import { archiveVendorProduct } from "@/app/helpers/dashboard/archiveVendorProduct";
import { deleteVendorProduct } from "@/app/helpers/dashboard/deleteVendorProduct";
import type { ProductChange } from "@/app/helpers/dashboard/vendorProductsView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";

export type ProductDialogKind = "archive" | "delete" | "inOrders";

/** `open` is apart from the rest, so the dialog keeps its words while it closes. */
type DialogState = { kind: ProductDialogKind; product: VendorProductSummary; open: boolean };

/*
  The archive and delete dialogs of the products page. A row changes only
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
  const [failed, setFailed] = useState(false);

  function openDialog(kind: ProductDialogKind, product: VendorProductSummary) {
    setFailed(false);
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
    setFailed(false);
    const result =
      kind === "delete"
        ? await deleteVendorProduct(product, scenario)
        : await archiveVendorProduct(product, scenario);
    setBusy(false);

    if (result.ok) {
      const removal = kind === "delete" ? "deleted" : "archived";
      onChange(product.id, { removal });
      // The name may be in the other script; the isolate keeps the sentence's order.
      showToast(formatMessage(t[removal], { name: isolate(product.name) }), null);
      setDialog({ kind, product, open: false });
    } else if (result.code === "PRODUCT_IN_ORDERS") {
      setDialog({ kind: "inOrders", product, open: true });
    } else {
      setFailed(true);
    }
  }

  return { dialog, busy, failed, openDialog, closeDialog, confirm };
}
