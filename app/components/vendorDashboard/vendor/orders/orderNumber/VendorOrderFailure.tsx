"use client";

import { useRouter } from "next/navigation";
import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* A failed load is not "page not found": the panel says the order did not load, and "Try again" asks again. */
export default function VendorOrderFailure() {
  const t = useTranslation("vendorOrders.details.failed");
  const retry = useTranslation("vendorOrders.failed");
  const router = useRouter();

  return (
    <LoadError
      title={t.title}
      body={t.body}
      tryAgain={retry.tryAgain}
      busyLabel={retry.retrying}
      onRetry={() => router.refresh()}
    />
  );
}
