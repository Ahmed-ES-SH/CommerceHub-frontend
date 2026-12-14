"use client";

import { useRouter } from "next/navigation";
import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* A failed load is not a missing order: it says so, and "Try again" asks the server once more. */
export default function AdminOrderFailure() {
  const t = useTranslation("adminOrderDetails.failed");
  const router = useRouter();

  return (
    <LoadError
      title={t.title}
      body={t.body}
      tryAgain={t.tryAgain}
      busyLabel={t.retrying}
      onRetry={() => router.refresh()}
    />
  );
}
