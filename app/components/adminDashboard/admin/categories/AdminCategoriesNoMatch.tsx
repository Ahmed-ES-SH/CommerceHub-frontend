import PillLink from "@/app/components/global/PillLink";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* The search found no category in either language. */
export default function AdminCategoriesNoMatch({ locale, q }: { locale: Locale; q: string }) {
  const t = useTranslation("categories.noMatch");
  const scenario = useMockScenario();

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 py-6">
      <p className="text-dusk-ink wrap-anywhere">{richMessage(t.title, { term: <bdi>{q}</bdi> })}</p>
      <PillLink
        href={withScenario(routes.admin.categories(locale), scenario)}
        variant="lineSmall"
        className="min-h-11"
      >
        {t.clear}
      </PillLink>
    </div>
  );
}
