"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* An order that failed to load is not a missing one. "Try again" asks the server for the page again. */
export default function OrderDetailsFailure() {
  const t = useTranslation("myOrders.details.loadFailed");
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();

  return (
    <main id="main" className="site-wrap flex-1 py-12">
      <LoadError
        title={t.title}
        body={t.body}
        tryAgain={t.tryAgain}
        busyLabel={t.retrying}
        isRetrying={isRetrying}
        onRetry={() => startRetry(() => router.refresh())}
      />
    </main>
  );
}
