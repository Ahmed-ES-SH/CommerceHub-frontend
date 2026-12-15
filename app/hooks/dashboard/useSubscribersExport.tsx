"use client";

import { useState, useSyncExternalStore } from "react";
import { downloadCsv } from "@/app/helpers/dashboard/downloadCsv";
import { exportVendorSubscribers } from "@/app/helpers/dashboard/exportVendorSubscribers";
import { subscribersCsv, subscribersFileName } from "@/app/helpers/dashboard/subscribersCsv";
import {
  rememberSubscribersExported,
  wereSubscribersExported,
} from "@/app/helpers/dashboard/subscribersExported";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

export type ExportStatus = "idle" | "preparing" | "done" | "failed";

/** Only this page writes the note, and it draws itself again right after. */
function subscribe(): () => void {
  return () => {};
}

/* "Export CSV" (build notes 21): asks for every subscriber, writes the file and says how it went. */
export function useSubscribersExport({
  locale,
  storeSlug,
  scenario,
}: {
  locale: Locale;
  storeSlug: string;
  scenario: string;
}) {
  const t = useTranslation("subscribers.export");
  const { showToast } = useToast();
  const [status, setStatus] = useState<ExportStatus>("idle");
  const exportedBefore = useSyncExternalStore(subscribe, wereSubscribersExported, () => false);

  async function exportFile() {
    if (status === "preparing") return;
    setStatus("preparing");
    const result = await exportVendorSubscribers(storeSlug, scenario);
    if (!result.ok) {
      setStatus("failed");
      return;
    }
    downloadCsv(subscribersFileName(storeSlug, new Date()), subscribersCsv(result.data));
    rememberSubscribersExported();
    setStatus("done");
    showToast(formatPlural(t.done, result.data.length, locale), null);
  }

  return { status, exportFile, hasExported: status === "done" || exportedBefore };
}
