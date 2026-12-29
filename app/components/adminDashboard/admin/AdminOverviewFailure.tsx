"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOverviewPart } from "@/app/lib/dashboard/adminOverviewTypes";

/* One part didn't load. It says so and never shows $0.00; the other parts stay (build notes 22). */
export default function AdminOverviewFailure({ part }: { part: AdminOverviewPart }) {
  const t = useTranslation("adminOverview.failed");
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();

  return (
    <LoadError
      title={t[part]}
      body={t.body}
      tryAgain={t.tryAgain}
      busyLabel={t.retrying}
      isRetrying={isRetrying}
      onRetry={() => startRetry(() => router.refresh())}
    />
  );
}
