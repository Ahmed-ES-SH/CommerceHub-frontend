import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";

/* The filters match no order (build notes 7): one sentence and the way back to the whole list. */
export default function VendorOrdersNoResults({
  locale,
  term,
  clearHref,
}: {
  locale: Locale;
  /** The search word, when there is one, named in the sentence. */
  term: string;
  clearHref: string;
}) {
  const t = getTranslations(locale, "vendorOrders").noResults;

  return (
    <div className="mt-4 flex flex-col items-start gap-4 rounded-xl border-2 border-dashed border-kerb-line p-9 max-sm:p-6">
      <h2 className="text-[1.25rem] font-bold text-night-ink">
        {term ? richMessage(t.withTerm, { term: <bdi>{term}</bdi> }) : t.title}
      </h2>
      <PillLink href={clearHref} scroll={false} variant="line" className="min-h-11">
        {t.clear}
      </PillLink>
    </div>
  );
}
