import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";

/*
  A search that matches nobody (build notes 21): one sentence with the word
  that was searched for, and the way back to the whole list.
*/
export default function VendorSubscribersNoResults({
  locale,
  term,
  clearHref,
}: {
  locale: Locale;
  term: string;
  clearHref: string;
}) {
  const t = getTranslations(locale, "subscribers").noResults;

  return (
    <div className="mt-4 flex flex-col items-start gap-4 rounded-xl border-2 border-dashed border-kerb-line p-9 max-sm:p-6">
      <h2 className="text-[1.25rem] font-bold wrap-anywhere text-night-ink">
        {term ? richMessage(t.withTerm, { term: <bdi>{term}</bdi> }) : t.title}
      </h2>
      <PillLink href={clearHref} scroll={false} variant="line" className="min-h-11">
        {t.clear}
      </PillLink>
    </div>
  );
}
