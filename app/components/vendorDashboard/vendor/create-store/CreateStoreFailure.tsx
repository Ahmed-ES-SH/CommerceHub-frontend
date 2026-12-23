"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import LoadError from "@/app/components/global/LoadError";
import CreateStoreHero from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreHero";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The page when nobody could say whether the person has a store. An empty form
  would tell them they have none. "Try again" asks the server again.
*/
export default function CreateStoreFailure() {
  const t = useTranslation("createStore");
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();

  return (
    <main id="main" className="flex-1">
      <CreateStoreHero title={t.hero.title} />
      <div className="site-wrap pt-section pb-section">
        <LoadError
          title={t.failed.title}
          body={t.failed.body}
          tryAgain={t.failed.tryAgain}
          busyLabel={t.failed.retrying}
          isRetrying={isRetrying}
          onRetry={() => startRetry(() => router.refresh())}
        />
      </div>
    </main>
  );
}
