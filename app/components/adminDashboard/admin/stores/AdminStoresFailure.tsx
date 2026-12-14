"use client";

import { useRouter } from "next/navigation";
import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  A failed part never turns into an empty one: the panel says what happened,
  and "Try again" asks the server for the page again. The other part stays.
*/
export default function AdminStoresFailure({ part }: { part: "queue" | "list" }) {
  const t = useTranslation(part === "queue" ? "adminStores.queueFailed" : "adminStores.failed");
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
