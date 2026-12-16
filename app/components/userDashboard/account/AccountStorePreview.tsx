"use client";

import StoreFrontPreview from "@/app/components/global/StoreFrontPreview";
import { storeStatusKey } from "@/app/helpers/dashboard/storeStatusKey";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AccountStoreFront } from "@/app/lib/dashboard/accountTypes";
import type { SessionStore } from "@/app/lib/global/mockSession";
import { cn } from "@/app/lib/global/utils";

type AccountStorePreviewProps = {
  store: SessionStore | null;
  /** The store's own front, or the sample fronts for a person without one. */
  fronts: AccountStoreFront[];
};

/*
  The right half of the store panel: waiting shopfronts when the shopper has
  no store yet, or the store's own front when it has one.
*/
export default function AccountStorePreview({ store, fronts }: AccountStorePreviewProps) {
  const t = useTranslation("account.store");
  const account = useTranslation("common.account");

  if (!store) {
    return (
      <div className="grid grid-cols-3 gap-3">
        {fronts.map((front) => (
          <StoreFrontPreview
            key={front.slug}
            name=""
            color={front.color}
            face={front.face}
            openingSoon={t.openingSoon}
            className="h-[170px] w-full sm:h-[200px] lg:h-[230px]"
          />
        ))}
      </div>
    );
  }

  const statusKey = storeStatusKey(store.status);

  return fronts.map((front) => (
    <StoreFrontPreview
      key={front.slug}
      name={store.name}
      color={front.color}
      face={front.face}
      photoUrl={front.photoUrl}
      openingSoon={statusKey ? account[statusKey] : undefined}
      className="h-[190px] w-full min-w-0 sm:h-[220px] lg:h-[230px]"
    />
  ));
}
