"use client";

import { useRouter } from "next/navigation";
import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* A failed load never turns into "Nothing needs your attention" (build notes 10). */
export default function AlertsFailure({ retry }: { retry?: () => void }) {
  const t = useTranslation("adminFrame.alertsPage");
  const router = useRouter();

  return (
    <LoadError
      title={t.failedTitle}
      body={t.failedBody}
      tryAgain={t.retry}
      busyLabel={t.retrying}
      // Without the error page's own retry, ask the server for the page again.
      onRetry={retry ?? (() => router.refresh())}
    />
  );
}
