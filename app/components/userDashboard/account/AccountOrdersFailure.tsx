"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import PillButton from "@/app/components/global/PillButton";
import AccountPanel from "@/app/components/userDashboard/account/AccountPanel";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { accountPillOnNight } from "@/app/lib/dashboard/accountStyles";
import { cn } from "@/app/lib/global/utils";

/*
  "Your orders" when they didn't load: never "No orders yet". Only this panel
  says so, and "Try again" keeps what is typed in the forms beside it.
*/
export default function AccountOrdersFailure() {
  const t = useTranslation("account.orders.failed");
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();

  return (
    <AccountPanel headingId="account-orders-heading" tone="night">
      <div role="alert" className="flex flex-col gap-2">
        <h2 id="account-orders-heading" className="font-heading text-[1.5rem] leading-tight font-extrabold">
          {t.title}
        </h2>
        <p className="m-0 text-ink-haze">{t.body}</p>
      </div>
      <PillButton
        variant="line"
        className={cn(accountPillOnNight, "mt-auto self-start")}
        aria-busy={isRetrying || undefined}
        disabled={isRetrying}
        onClick={() => startRetry(() => router.refresh())}
      >
        {isRetrying ? t.retrying : t.tryAgain}
      </PillButton>
    </AccountPanel>
  );
}
