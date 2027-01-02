"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  A search that got no answer, which says nothing about what the stores sell.
  "Try again" asks the server for the page again.
*/
export default function SearchFailure({ reason }: { reason: "failed" | "tooMany" }) {
  const t = useTranslation("search");
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();

  return (
    <div id="results" className="site-wrap scroll-mt-24 pt-8 pb-section">
      <LoadError
        {...t[reason]}
        tryAgain={t.retry}
        busyLabel={t.retrying}
        isRetrying={isRetrying}
        onRetry={() => startRetry(() => router.refresh())}
      />
    </div>
  );
}
