import PillLink from "@/app/components/global/PillLink";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* The search found no category in either language. */
export default function AdminCategoriesNoMatch({ locale, q }: { locale: Locale; q: string }) {
  const t = useTranslation("categories.noMatch");

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 py-6">
      <p className="text-dusk-ink wrap-anywhere">{richMessage(t.title, { term: <bdi>{q}</bdi> })}</p>
      <PillLink href={routes.admin.categories(locale)} variant="lineSmall" className="min-h-11">
        {t.clear}
      </PillLink>
    </div>
  );
}
