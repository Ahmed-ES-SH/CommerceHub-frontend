"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/** The look didn't load: "Try again" asks the server for the page again. */
export default function StoreThemeFailure() {
  const t = useTranslation("storeTheme.failed");
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();

  return (
    <LoadError
      title={t.title}
      body={t.body}
      tryAgain={t.tryAgain}
      busyLabel={t.retrying}
      isRetrying={isRetrying}
      onRetry={() => startRetry(() => router.refresh())}
    />
  );
}
