import PillLink from "@/app/components/website/shared/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/website/routes";
import type { CategoryRef } from "@/app/lib/website/types";

type StoresEmptyProps = {
  locale: Locale;
  /** The filtered category, or null when ?category= names none. */
  category: CategoryRef | null;
};

/*
  The empty state (DESIGN.md, Cards / Containers): a 2px dashed Kerb Line
  outline holding what happened, what to try, and a line button back to
  every store.
*/
export default function StoresEmpty({ locale, category }: StoresEmptyProps) {
  const t = getTranslations(locale, "directory").empty;

  return (
    <div className="rounded-[14px] border-2 border-dashed border-kerb-line p-9 max-sm:p-6">
      <h2 className="mb-1.5 text-[1.25rem] font-bold">
        {category ? richMessage(t.title, { category: <bdi>{category.name}</bdi> }) : t.unknown}
      </h2>
      <p className="mb-4 text-dusk-ink">{t.body}</p>
      <PillLink href={routes.stores(locale)} scroll={false}>
        {t.clear}
      </PillLink>
    </div>
  );
}
