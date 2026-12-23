"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import LoadError from "@/app/components/global/LoadError";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  Laravel gave no answer about the order, or about who is signed in. That is
  neither a missing order nor a failed payment, so the page says only that.
*/
export default function PaymentResultFailure() {
  const t = useTranslation("paymentResult.failed");
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();

  return (
    <main id="main" className="flex-1">
      <div className="site-wrap py-12">
        <h1 className="sr-only">{t.heading}</h1>
        <LoadError
          title={t.title}
          body={t.body}
          tryAgain={t.tryAgain}
          busyLabel={t.retrying}
          isRetrying={isRetrying}
          onRetry={() => startRetry(() => router.refresh())}
        />
      </div>
    </main>
  );
}
