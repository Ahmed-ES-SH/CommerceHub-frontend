"use client";

import { useRouter } from "next/navigation";
import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  A failed load never turns into an empty Overview (build notes 09): the panel
  says what happened, and "Try again" asks the server for the page again. The
  title names what is missing: the whole page or only the store's numbers.
*/
export default function VendorOverviewFailure({ title }: { title: string }) {
  const t = useTranslation("vendorOverview.failed");
  const router = useRouter();

  return (
    <LoadError
      title={title}
      body={t.body}
      tryAgain={t.tryAgain}
      busyLabel={t.retrying}
      onRetry={() => router.refresh()}
    />
  );
}
