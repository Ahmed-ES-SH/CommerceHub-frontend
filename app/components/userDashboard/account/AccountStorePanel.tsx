"use client";

import { CircleAlert } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SessionStore } from "@/app/lib/global/mockSession";
import { accountPillOnNight } from "@/app/lib/dashboard/accountStyles";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

type AccountStorePanelProps = { store: SessionStore | null };

const statusKeys = {
  pending: "storeWaiting",
  rejected: "storeRejected",
  suspended: "storeSuspended",
} as const;

/*
  The quiet night row at the foot (build notes 17): a person without a store
  is invited to open one; a person with a store is sent to the seller
  dashboard. A store that is not open says why in words, never by color alone.
*/
export default function AccountStorePanel({ store }: AccountStorePanelProps) {
  const t = useTranslation("account.store");
  const account = useTranslation("common.account");
  const locale = useLocale();
  const status = store && store.status !== "active" ? account[statusKeys[store.status]] : null;

  return (
    <section
      aria-labelledby="account-store-heading"
      className="focus-on-dark flex flex-col gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-8"
    >
      <div className="flex min-w-0 flex-col gap-1.5">
        <h2
          id="account-store-heading"
          className="font-heading text-[1.7rem] leading-tight font-extrabold max-sm:text-[1.4rem]"
        >
          {store ? <bdi>{store.name}</bdi> : t.openTitle}
        </h2>
        {status && (
          <p className="m-0 flex items-center gap-2 text-[0.95rem] font-bold text-marigold">
            <CircleAlert className="size-4 shrink-0" aria-hidden="true" focusable="false" />
            <span>{status}</span>
          </p>
        )}
        {!store && <p className="m-0 max-w-[56ch] text-[1.02rem] text-ink-haze">{t.openText}</p>}
      </div>
      <PillLink
        href={store ? routes.vendor.overview(locale) : routes.vendor.createStore(locale)}
        variant="line"
        className={cn(accountPillOnNight, "shrink-0 px-7")}
      >
        {store ? t.goToDashboard : t.open}
      </PillLink>
    </section>
  );
}
