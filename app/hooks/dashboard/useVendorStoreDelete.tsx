"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteVendorStore } from "@/app/helpers/dashboard/deleteVendorStore";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorStoreSettings } from "@/app/lib/dashboard/vendorTypes";
import { getSessionSnapshot, writeSession } from "@/app/lib/global/mockSession";
import { routes } from "@/app/lib/global/routes";

/*
  Delete store (build notes 8). The page knows two reasons to refuse and
  shows them before anyone clicks; the server decides, so an answer that
  contradicts the page turns the page's own knowledge around instead of
  showing a vague failure. Only a store without orders gets the dialog,
  which asks for the address typed exactly.
*/
export default function useVendorStoreDelete(settings: VendorStoreSettings, scenario: string) {
  const t = useTranslation("storeSettings.delete");
  const router = useRouter();
  const locale = useLocale();
  const [hasOrders, setHasOrders] = useState(settings.has_orders);
  const [isDemo, setIsDemo] = useState(settings.is_demo);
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

  // The seller has no store from now on, so the session forgets it.
  function forgetStore() {
    const session = getSessionSnapshot();
    if (session.status === "signedIn") writeSession({ ...session.me, store: null });
  }

  async function confirm() {
    if (typed !== settings.slug) {
      setMismatch(true);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const answer = await deleteVendorStore(settings.slug, typed, scenario);
      if (answer.ok) {
        forgetStore();
        router.push(routes.vendor.createStore(locale));
        return;
      }
      if (answer.code === "STORE_HAS_ORDERS") setHasOrders(true);
      else if (answer.code === "DEMO_RESTRICTED") setIsDemo(true);
      else setError(t.dialog.failed);
      if (answer.code !== "FAILED") setOpen(false);
    } finally {
      setBusy(false);
    }
  }

  return { hasOrders, isDemo, open, setOpen, typed, busy, error, mismatch, ask, type, confirm };
}

export type VendorStoreDeleteState = ReturnType<typeof useVendorStoreDelete>;
