import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* The filters match no order (build notes 7): one sentence and the way back to the whole list. */
export default function VendorOrdersNoResults({
  locale,
  clearHref,
}: {
  locale: Locale;
  clearHref: string;
}) {
  const t = getTranslations(locale, "vendorOrders").noResults;

  return (
    <div className="flex flex-col items-start gap-4 rounded-xl border-2 border-dashed border-kerb-line p-9 max-sm:p-6">
      <h2 className="text-[1.25rem] font-bold text-night-ink">{t.title}</h2>
      <PillLink href={clearHref} variant="line" className="min-h-11">
        {t.clear}
      </PillLink>
    </div>
  );
}
