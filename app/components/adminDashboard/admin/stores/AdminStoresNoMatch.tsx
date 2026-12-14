import PillLink from "@/app/components/global/PillLink";
import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreStatus } from "@/app/lib/global/orderTypes";

/*
  There are stores, but none to show here: the search found none, or no
  store has the chosen status. Clearing the search keeps the status.
*/
export default function AdminStoresNoMatch({
  locale,
  status,
  q,
  scenario,
}: {
  locale: Locale;
  status: StoreStatus | null;
  q: string;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminStores");
  const wayBack = q
    ? { text: t.noResults.text, label: t.noResults.clear, href: storesHref(locale, { status }, scenario) }
    : { text: t.noStatus.text, label: t.noStatus.showAll, href: storesHref(locale, {}, scenario) };

  return (
    <div className="flex flex-col items-start gap-4 rounded-xl border-2 border-dashed border-kerb-line p-9 max-sm:p-6">
      <p className="text-[1.25rem] font-bold text-night-ink">{wayBack.text}</p>
      <PillLink href={wayBack.href} variant="line" className="min-h-11">
        {wayBack.label}
      </PillLink>
    </div>
  );
}
