"use client";

import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* A failed load never turns into "Nothing needs your attention" (build notes 10). */
export default function AlertsError({ retry }: { retry: () => void }) {
  const t = useTranslation("adminFrame.alertsPage");

  return (
    <LoadError title={t.failedTitle} body={t.failedBody} tryAgain={t.retry} busyLabel={t.retrying} onRetry={retry} />
  );
}
