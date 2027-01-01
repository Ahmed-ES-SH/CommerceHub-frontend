"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The home page of a build that couldn't reach the API. It is refreshed by the
  visits that follow, and "Try again" asks the server for it again.
*/
export default function HomeLoadFailure() {
  const t = useTranslation("errorPages.error");
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();

  return (
    <main id="main" className="flex-1">
      <div className="site-wrap py-section">
        <LoadError
          title={t.title}
          body={t.body}
          tryAgain={t.retry}
          busyLabel={t.retrying}
          isRetrying={isRetrying}
          onRetry={() => startRetry(() => router.refresh())}
        />
      </div>
    </main>
  );
}
