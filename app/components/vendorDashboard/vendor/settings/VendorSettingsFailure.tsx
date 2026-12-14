"use client";

import { useRouter } from "next/navigation";
import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  A failed load never turns into an empty form (build notes 8): the panel
  says what happened, and "Try again" asks the server for the page again.
*/
export default function VendorSettingsFailure() {
  const t = useTranslation("storeSettings.failed");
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
