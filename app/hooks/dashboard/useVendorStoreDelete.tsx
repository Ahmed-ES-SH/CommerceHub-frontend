"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteVendorStore, leaveForCreateStore } from "@/app/helpers/dashboard/deleteVendorStore";
import { reloadStalePage } from "@/app/helpers/dashboard/reloadStalePage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ApiVendorStore } from "@/app/lib/dashboard/vendorStoreSchemas";
import { refreshSession } from "@/app/lib/global/sessionStore";

/*
  Delete store (build notes 8). The page knows two reasons to refuse and
  shows them before anyone clicks; the server decides, so an answer that
  contradicts the page turns the page's own knowledge around instead of
  showing a vague failure. Only a store that may go gets the dialog, which
  asks for the address typed exactly.
*/
export default function useVendorStoreDelete(store: ApiVendorStore, isDemoAccount: boolean) {
  const t = useTranslation("storeSettings.delete");
  const router = useRouter();
  const locale = useLocale();
  const toast = useToast();
  const [refused, setRefused] = useState<"hasHistory" | "demo" | null>(null);
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mismatch, setMismatch] = useState(false);

  function ask() {
    setTyped("");
    setError(null);
    setMismatch(false);
    setOpen(true);
  }

  function type(value: string) {
    setTyped(value);
    setMismatch(false);
  }

  async function confirm() {
    if (typed !== store.slug) {
      setMismatch(true);
      return;
    }
    setBusy(true);
    setError(null);
    const outcome = await deleteVendorStore(store.slug, locale);
    // The page is being left, so the dialog stays busy.
    if (outcome === "deleted") return leaveForCreateStore(locale, t.deletedToast);
    if (outcome === "stale") return reloadStalePage(t.stale);
    setBusy(false);
    if (outcome === "notDeleted") return setError(t.dialog.failed);
    if (outcome === "unknown") return setError(t.dialog.unknown);
    setOpen(false);
    if (outcome !== "notWritable") return setRefused(outcome);
    // The page turns read-only and says why once it has loaded again.
    toast.showToast(t.suspended, null);
    refreshSession();
    router.refresh();
  }

  return {
    hasHistory: store.has_history || refused === "hasHistory",
    isDemo: isDemoAccount || refused === "demo",
    open,
    setOpen,
    typed,
    busy,
    error,
    mismatch,
    ask,
    type,
    confirm,
  };
}

export type VendorStoreDeleteState = ReturnType<typeof useVendorStoreDelete>;
