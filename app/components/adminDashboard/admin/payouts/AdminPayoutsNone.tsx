import PillLink from "@/app/components/global/PillLink";
import { PAYOUTS_FILTER_ID } from "@/app/helpers/dashboard/adminPayoutsView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminPayoutStore } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  No payouts at all, none for the chosen store, or an address that no store has.
  The button goes away with its message, so the filter takes the focus.
*/
export default function AdminPayoutsNone({
  locale,
  filterStore,
  storeAddress,
}: {
  locale: Locale;
  filterStore: AdminPayoutStore | null;
  storeAddress: string | null;
}) {
  const t = useTranslation("payouts.list");

  function message() {
    if (filterStore) return richMessage(t.noneForStore, { store: <bdi>{filterStore.name}</bdi> });
    if (storeAddress) return richMessage(t.unknownStore, { store: <bdi dir="ltr">{storeAddress}</bdi> });
    return t.none;
  }

  return (
    <div className="flex flex-col items-start gap-4 py-8">
      <p className="text-[1.15rem] leading-tight font-bold wrap-anywhere text-night-ink">{message()}</p>
      {storeAddress && (
        <PillLink
          href={routes.admin.payouts(locale)}
          scroll={false}
          className="min-h-11"
          onClick={() => document.querySelector<HTMLSelectElement>(`#${PAYOUTS_FILTER_ID} select`)?.focus()}
        >
          {t.showAll}
        </PillLink>
      )}
    </div>
  );
}
