import EmptyPanel from "@/app/components/global/EmptyPanel";
import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import { categoryName } from "@/app/helpers/website/categoryName";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { CategoryRef } from "@/app/lib/global/catalogTypes";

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
    <EmptyPanel
      title={category ? richMessage(t.title, { category: <bdi>{categoryName(locale, category)}</bdi> }) : t.unknown}
      body={t.body}
      action={
        <PillLink href={routes.stores(locale)} scroll={false} className="mt-4">
          {t.clear}
        </PillLink>
      }
    />
  );
}
