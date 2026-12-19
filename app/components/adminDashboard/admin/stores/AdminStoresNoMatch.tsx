import PillLink from "@/app/components/global/PillLink";
import { storesHref, type StoreSort } from "@/app/helpers/dashboard/adminStoresView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreStatus } from "@/app/lib/global/orderTypes";

/*
  There are stores, but none to show here: the search found none, or no
  store has the chosen status. Clearing the search keeps the status and sort.
*/
export default function AdminStoresNoMatch({
  locale,
  status,
  q,
  sort,
  scenario,
}: {
  locale: Locale;
  status: StoreStatus | null;
  q: string;
  sort: StoreSort | null;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminStores");
  const heading = q ? richMessage(t.noResults.withTerm, { term: <bdi>{q}</bdi> }) : t.noStatus.text;
  const action = q
    ? { href: storesHref(locale, { status, q: "", sort }, scenario), label: t.noResults.clear }
    : { href: storesHref(locale, { q, sort }, scenario), label: t.noStatus.showAll };

  return (
    <div className="mt-4 flex flex-col items-start gap-4 rounded-xl border-2 border-dashed border-kerb-line p-9 max-sm:p-6">
      <h2 className="text-[1.25rem] font-bold text-night-ink">{heading}</h2>
      <PillLink href={action.href} scroll={false} variant="line" className="min-h-11">
        {action.label}
      </PillLink>
    </div>
  );
}
