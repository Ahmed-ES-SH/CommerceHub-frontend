"use client";

import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import SelectField from "@/app/components/global/form/SelectField";
import { payoutsHref, PAYOUTS_FILTER_ID } from "@/app/helpers/dashboard/adminPayoutsView";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminPayoutStore } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  Whose payouts the list shows. The choice lives in the address, so a
  store's page can link to it. It shows at once, while the old list stays
  until the server has answered.
*/
export default function AdminPayoutsFilter({
  locale,
  stores,
  chosenStore,
  scenario,
}: {
  locale: Locale;
  stores: AdminPayoutStore[];
  chosenStore: AdminPayoutStore | null;
  scenario: string;
}) {
  const t = useTranslation("payouts.list");
  const router = useRouter();
  const [loading, startTransition] = useTransition();
  const [chosenSlug, showChosen] = useOptimistic(chosenStore?.slug ?? "");
  // A store's page can link here before its first sale, when it has no balance yet.
  const isListed = !chosenStore || stores.some((store) => store.id === chosenStore.id);
  const options = isListed ? stores : [...stores, chosenStore];

  function choose(slug: string) {
    startTransition(() => {
      showChosen(slug);
      router.push(payoutsHref(locale, slug || null, scenario), { scroll: false });
    });
  }

  return (
    <div className="w-60 max-w-full max-sm:w-full">
      <SelectField
        id={PAYOUTS_FILTER_ID}
        label={t.filter}
        value={chosenSlug}
        aria-busy={loading}
        onChange={(event) => choose(event.target.value)}
      >
        <option value="">{t.allStores}</option>
        {options.map((store) => (
          <option key={store.id} value={store.slug}>
            {isolate(store.name)}
          </option>
        ))}
      </SelectField>
    </div>
  );
}
