"use client";

import { CircleAlert } from "lucide-react";
import AccountPanel from "@/app/components/userDashboard/account/AccountPanel";
import AccountStorePreview from "@/app/components/userDashboard/account/AccountStorePreview";
import PillLink from "@/app/components/global/PillLink";
import { storeStatusKey } from "@/app/helpers/dashboard/storeStatusKey";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { accountPillOnNight } from "@/app/lib/dashboard/accountStyles";
import type { AccountStoreFront, AccountStreetStore } from "@/app/lib/dashboard/accountTypes";
import type { SessionStore } from "@/app/lib/global/me";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

type AccountStorePanelProps = {
  store: SessionStore | null;
  /** Their colors and faces dress the waiting fronts of a person without a store. */
  streetStores: AccountStreetStore[];
  ownFront: AccountStoreFront | null;
  /** A shared demo account, which can't open a store. */
  demo: boolean;
};

/** An unnamed front that waits behind its shutter, beside the invitation. */
function waitingFront({ slug, theme }: AccountStreetStore): AccountStoreFront {
  return { slug, color: theme.primary_color, face: theme.face, photoUrl: null };
}

/*
  The quiet night row at the foot (build notes 17): a person without a store
  is invited to open one; a person with a store is sent to the seller
  dashboard. A store that is not open says why in words, never by color alone.
  A store that is not open has no public page to paint a front from, so its text
  takes the full width.
*/
export default function AccountStorePanel({ store, streetStores, ownFront, demo }: AccountStorePanelProps) {
  const t = useTranslation("account.store");
  const account = useTranslation("common.account");
  const locale = useLocale();
  const statusKey = store ? storeStatusKey(store.status) : null;
  const status = statusKey ? account[statusKey] : null;
  // The slug is checked because the browser may know of another store than the server did.
  const ownFronts = ownFront && ownFront.slug === store?.slug ? [ownFront] : [];
  const fronts = store ? ownFronts : streetStores.map(waitingFront);
  const hasPreview = fronts.length > 0;
  const openText = demo ? t.openTextDemo : t.openText;

  return (
    <AccountPanel headingId="account-store-heading" tone="night">
      <div className={cn("grid gap-6", hasPreview && "lg:grid-cols-2 lg:items-center lg:gap-10")}>
        <div className="flex min-w-0 flex-col items-start gap-5">
          <div className="flex min-w-0 flex-col gap-1.5">
            <h2
              id="account-store-heading"
              className="font-heading text-[2.1rem] leading-tight font-extrabold max-sm:text-[1.6rem]"
            >
              {store ? <bdi>{store.name}</bdi> : t.openTitle}
            </h2>
            {status && (
              <p className="m-0 flex items-center gap-2 text-[0.95rem] font-bold text-marigold">
                <CircleAlert className="size-4 shrink-0" aria-hidden="true" focusable="false" />
                <span>{status}</span>
              </p>
            )}
            <p className="m-0 max-w-[48ch] text-[1.02rem] text-ink-haze">
              {store ? t.manageText : openText}
            </p>
          </div>
          <PillLink
            href={store ? routes.vendor.overview(locale) : routes.vendor.createStore(locale)}
            variant="line"
            className={cn(accountPillOnNight, "shrink-0 px-7")}
          >
            {store ? t.goToDashboard : t.open}
          </PillLink>
        </div>
        {hasPreview && <AccountStorePreview store={store} fronts={fronts} />}
      </div>
    </AccountPanel>
  );
}
