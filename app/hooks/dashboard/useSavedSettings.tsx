"use client";

import { useEffect, useRef, useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { savedStoreOf, type SavedStore } from "@/app/helpers/dashboard/savedStore";
import type { VendorSettingsValues } from "@/app/lib/dashboard/vendorSettingsSchema";
import type { ApiVendorStore } from "@/app/lib/dashboard/vendorStoreSchemas";

const TEXT_FIELDS = ["name", "description"] as const;

/*
  What the server holds of the store, as Store settings last learned it: from
  the page's own load, or from the answer to a save. A text field the seller
  hasn't changed follows it; a changed one keeps what was typed.
*/
export default function useSavedSettings(form: UseFormReturn<VendorSettingsValues>, store: ApiVendorStore) {
  const [latest, setLatest] = useState(() => ({ from: store, saved: savedStoreOf(store) }));
  // The page loaded again, so what it read replaces what was known.
  if (latest.from !== store) setLatest({ from: store, saved: savedStoreOf(store) });
  const { saved } = latest;
  const followed = useRef<SavedStore>(saved);

  useEffect(() => {
    const before = followed.current;
    if (before === saved) return;
    followed.current = saved;
    for (const field of TEXT_FIELDS) {
      const typed = form.getValues(field).trim();
      // Untouched, or just saved: the server's own spelling of it.
      if (typed === before[field] || typed === saved[field]) form.setValue(field, saved[field]);
    }
  }, [form, saved]);

  function keepAnswer(answer: ApiVendorStore) {
    setLatest((current) => ({ ...current, saved: savedStoreOf(answer) }));
  }

  return { saved, keepAnswer };
}
