"use client";

import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import ListFilterSelect from "@/app/components/global/ListFilterSelect";
import { PAYOUTS_FILTER_ID } from "@/app/helpers/dashboard/adminPayoutsView";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminPayoutStore } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  Whose payouts the list shows. The choice lives in the address, so a
  store's page can link to it. It shows at once, while the old list stays
  until the server has answered.
*/
export default function AdminPayoutsFilter({
  locale,
  stores,
  chosenStore,
  storeAddress,
}: {
  locale: Locale;
  stores: AdminPayoutStore[];
  chosenStore: AdminPayoutStore | null;
  storeAddress: string | null;
}) {
  const t = useTranslation("payouts.list");
  const router = useRouter();
  const [loading, startTransition] = useTransition();
  const filtered = chosenStore?.slug ?? storeAddress ?? "";
  const [chosenSlug, showChosen] = useOptimistic(filtered);

  const options = stores.map((store) => ({ value: store.slug, label: isolate(store.name) }));
  // A store may have no sale yet, or no store has this address; the select still has to show what is filtered.
  if (filtered && !stores.some((store) => store.slug === filtered)) {
    options.push({ value: filtered, label: isolate(chosenStore?.name ?? filtered) });
  }

  function choose(slug: string) {
    startTransition(() => {
      showChosen(slug);
      router.push(routes.admin.payouts(locale, { store: slug }), { scroll: false });
    });
  }

  return (
    <div
      id={PAYOUTS_FILTER_ID}
      aria-busy={loading}
      className="flex min-w-0 [&>div]:max-sm:w-full max-sm:w-full"
    >
      <ListFilterSelect
        label={t.filter}
        value={chosenSlug}
        options={[{ value: "", label: t.allStores }, ...options]}
        onChange={choose}
      />
    </div>
  );
}
