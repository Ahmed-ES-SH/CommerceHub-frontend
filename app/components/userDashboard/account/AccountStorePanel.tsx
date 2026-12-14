"use client";

import { CircleAlert } from "lucide-react";
import AccountFront from "@/app/components/userDashboard/account/AccountFront";
import PillLink from "@/app/components/global/PillLink";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AccountPageData } from "@/app/lib/dashboard/accountTypes";
import type { SessionStore } from "@/app/lib/global/mockSession";
import { accountPillOnNight } from "@/app/lib/dashboard/accountStyles";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

type AccountStorePanelProps = {
  store: SessionStore | null;
  fronts: AccountPageData["fronts"];
  openingSoonFronts: AccountPageData["openingSoonFronts"];
};

const statusKeys = {
  pending: "storeWaiting",
  rejected: "storeRejected",
  suspended: "storeSuspended",
} as const;

/*
  The wide night panel at the foot (build notes 17). A person without a
  store is invited to open one, with three painted fronts; a person with a
  store is sent to the seller dashboard, next to the store's own front. A
  store that is not open says why in words, never by color alone.
*/
export default function AccountStorePanel({ store, fronts, openingSoonFronts }: AccountStorePanelProps) {
  const t = useTranslation("account.store");
  const account = useTranslation("common.account");
  const locale = useLocale();
  const ownTheme = store ? (fronts[store.slug] ?? openingSoonFronts[0]) : undefined;
  const status = store && store.status !== "active" ? account[statusKeys[store.status]] : null;

  return (
    <section
      aria-labelledby="account-store-heading"
      className="focus-on-dark grid min-h-[300px] grid-cols-1 gap-8 overflow-hidden rounded-t-2xl bg-night-ink text-canvas-white lg:grid-cols-2"
    >
      <div className="flex flex-col items-start justify-between gap-6 p-9 max-sm:p-6">
        <div className="flex flex-col gap-3">
          <h2 id="account-store-heading" className="font-heading text-[2.2rem] leading-tight font-extrabold max-sm:text-[1.8rem]">
            {store ? <bdi>{store.name}</bdi> : t.openTitle}
          </h2>
          {status && (
            <p className="m-0 flex items-center gap-2 text-[0.95rem] font-bold text-marigold">
              <CircleAlert className="size-4 shrink-0" aria-hidden="true" focusable="false" />
              <span>{status}</span>
            </p>
          )}
          <p className="m-0 max-w-[46ch] text-[1.05rem] text-ink-haze">
            {store ? t.ownText : t.openText}
          </p>
        </div>
        <PillLink
          href={store ? routes.vendor.overview(locale) : routes.vendor.createStore(locale)}
          variant="line"
          className={cn(accountPillOnNight, "px-7")}
        >
          {store ? t.goToDashboard : t.open}
        </PillLink>
      </div>
      <div className="flex h-[260px] items-end px-8 pt-7 max-sm:px-6">
        {store && ownTheme ? (
          <AccountFront
            theme={ownTheme}
            name={store.name}
            shutterLabel={store.status === "active" ? undefined : (status ?? undefined)}
            className="mx-auto w-full max-w-72"
          />
        ) : (
          <div className="grid h-full w-full grid-cols-3 gap-3">
            {openingSoonFronts.map((theme) => (
              <AccountFront key={theme.primary_color} theme={theme} shutterLabel={t.soon} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
