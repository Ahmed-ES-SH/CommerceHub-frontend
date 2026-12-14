import PillLink from "@/app/components/global/PillLink";
import { payoutsHref, PAYOUTS_FILTER_ID } from "@/app/helpers/dashboard/adminPayoutsView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminPayoutStore } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";

/* No payouts at all, or none for the chosen store. The button goes away with its message, so the filter takes the focus. */
export default function AdminPayoutsNone({
  locale,
  filterStore,
  scenario,
}: {
  locale: Locale;
  filterStore: AdminPayoutStore | null;
  scenario: string;
}) {
  const t = useTranslation("payouts.list");

  return (
    <div className="flex flex-col items-start gap-4 rounded-xl border-2 border-dashed border-kerb-line p-9 max-sm:p-6">
      <p className="text-[1.25rem] font-bold text-night-ink">
        {filterStore ? richMessage(t.noneForStore, { store: <bdi>{filterStore.name}</bdi> }) : t.none}
      </p>
      {filterStore && (
        <PillLink
          href={payoutsHref(locale, null, scenario)}
          scroll={false}
          className="min-h-11"
          onClick={() => document.getElementById(PAYOUTS_FILTER_ID)?.focus()}
        >
          {t.showAll}
        </PillLink>
      )}
    </div>
  );
}
