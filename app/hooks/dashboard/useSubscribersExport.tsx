"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { downloadCsv } from "@/app/helpers/dashboard/downloadCsv";
import { exportVendorSubscribers } from "@/app/helpers/dashboard/exportVendorSubscribers";
import {
  rememberSubscribersExported,
  wereSubscribersExported,
} from "@/app/helpers/dashboard/subscribersExported";
import { subscribersFileName } from "@/app/helpers/dashboard/subscribersFileName";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

export type ExportStatus = "idle" | "preparing" | "done" | "failed";

/** Only this page writes the note, and it draws itself again right after. */
function subscribe(): () => void {
  return () => {};
}

/* "Export CSV" (build notes 21): asks for the file of every subscriber, saves it and says how it went. */
export function useSubscribersExport({ locale, storeSlug }: { locale: Locale; storeSlug: string }) {
  const t = useTranslation("subscribers.export");
  const { showToast } = useToast();
  const [status, setStatus] = useState<ExportStatus>("idle");
  const exportedBefore = useSyncExternalStore(subscribe, wereSubscribersExported, () => false);

  // A second press can come before the page shows the first one.
  const running = useRef(false);

  async function exportFile() {
    if (running.current) return;
    running.current = true;
    setStatus("preparing");
    const result = await exportVendorSubscribers();
    running.current = false;
    if (!result.ok) {
      setStatus("failed");
      return;
    }
    const { file, count } = result.data;
    downloadCsv(subscribersFileName(storeSlug, new Date()), file);
    rememberSubscribersExported();
    setStatus("done");
    showToast(count === null ? t.doneUncounted : formatPlural(t.done, count, locale), null);
  }

  return { status, exportFile, hasExported: status === "done" || exportedBefore };
}
