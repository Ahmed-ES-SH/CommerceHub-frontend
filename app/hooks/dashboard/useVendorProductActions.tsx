"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  archiveVendorProduct,
  unarchiveVendorProduct,
} from "@/app/helpers/dashboard/archiveVendorProduct";
import { deleteVendorProduct } from "@/app/helpers/dashboard/deleteVendorProduct";
import { nominateVendorProduct } from "@/app/helpers/dashboard/nominateVendorProduct";
import { reloadStalePage } from "@/app/helpers/dashboard/reloadStalePage";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";

export type ProductDialogKind =
  | "archive"
  | "unarchive"
  | "delete"
  | "inOrders"
  | "keptArchived"
  | "nominate";

/** `open` is apart from the rest, so the dialog keeps its words while it closes. */
type DialogState = { kind: ProductDialogKind; product: VendorProductSummary; open: boolean };

/** What the dialog stays open to say. */
type DialogProblem = "FAILED" | "NO_ANSWER" | "NO_ACTIVE_OPTION" | "DEMO_RESTRICTED";

const archive = { run: archiveVendorProduct, toast: "archived" } as const;

/** What each dialog asks the server, and the message after a yes. */
const ACTIONS = {
  archive,
  inOrders: archive,
  unarchive: { run: unarchiveVendorProduct, toast: "unarchived" },
  delete: { run: deleteVendorProduct, toast: "deleted" },
  nominate: { run: nominateVendorProduct, toast: "nominated" },
} as const;

/*
  The archive, unarchive, delete and request-featuring dialogs of the products
  page. A failed answer keeps the dialog open with its message, a product that
  past orders hold turns the delete dialog into the "archive instead" one
  (build notes 5), and after a change, or news of one, the page asks the server
  for the list again.
*/
export function useVendorProductActions({ storeId }: { storeId: number }) {
  const t = useTranslation("vendorProducts");
  const locale = useLocale();
  const router = useRouter();
  const { showToast } = useToast();
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<DialogProblem | null>(null);

  function openDialog(kind: ProductDialogKind, product: VendorProductSummary) {
    setProblem(null);
    setDialog({ kind, product, open: true });
  }

  function closeDialog() {
    if (busy) return;
    setDialog((current) => current && { ...current, open: false });
  }

  /** Closes the dialog, says `message` about the product and reads the list again. */
  function finish(message: string, product: VendorProductSummary) {
    setDialog((current) => current && { ...current, open: false });
    // The name may be in the other script; the isolate keeps the sentence's order.
    showToast(formatMessage(message, { name: isolate(product.name) }), null);
    router.refresh();
  }

  async function confirm() {
    if (!dialog) return;
    const { kind, product } = dialog;
    if (kind === "keptArchived") return;
    setBusy(true);
    setProblem(null);
    const action = ACTIONS[kind];
    const result = await action.run({ productId: product.id, storeId, locale });

    if (result.ok) {
      setBusy(false);
      finish(t.toast[action.toast], product);
      return;
    }
    // The page is being left, so the dialog stays busy.
    if (result.code === "STALE") return reloadStalePage(t.stale);
    setBusy(false);
    if (result.code === "PRODUCT_IN_ORDERS") {
      const next = product.status === "archived" ? "keptArchived" : "inOrders";
      setDialog({ kind: next, product, open: true });
    } else if (result.code === "ILLEGAL_TRANSITION") {
      finish(t.toast.changed, product);
    } else if (result.code === "GONE") {
      finish(t.toast.gone, product);
    } else if (result.code === "NOT_WRITABLE") {
      finish(t.toast.notWritable, product);
    } else {
      setProblem(result.code);
    }
  }

  return { dialog, busy, problem, openDialog, closeDialog, confirm };
}
