"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  In the rows' place when the list couldn't be read, so the page never says
  that no store matches. "Try again" asks the server for the page again.
*/
export default function StoresLoadFailure() {
  const t = useTranslation("directory.failed");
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
