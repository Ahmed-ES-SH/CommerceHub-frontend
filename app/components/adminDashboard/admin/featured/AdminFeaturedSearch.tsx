import AdminFeaturedResults from "@/app/components/adminDashboard/admin/featured/AdminFeaturedResults";
import AdminFeaturedSearchForm from "@/app/components/adminDashboard/admin/featured/AdminFeaturedSearchForm";
import AdminFeaturedTitle from "@/app/components/adminDashboard/admin/featured/AdminFeaturedTitle";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeatured";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* "Feature any product": before a search only the field, then the matches or why there are none. */
export default function AdminFeaturedSearch({
  locale,
  q,
  scenario,
  results,
  mainAction,
  board,
}: {
  locale: Locale;
  q: string;
  scenario: string;
  results: AdminFeaturedProduct[] | null;
  /** True when no nomination waits, so "Search" gets the marigold button. */
  mainAction: boolean;
  board: AdminFeaturedState;
}) {
  const t = useTranslation("featured.search");

  function outcome() {
    if (!results) return q && t.tooShort;
    if (results.length === 0) return richMessage(t.none, { term: <bdi>{q}</bdi> });
    return formatPlural(t.matches, results.length, locale);
  }

  return (
    <section
      aria-labelledby="featured-search-title"
      className="flex flex-col gap-5 rounded-2xl bg-awning-mist p-6 text-night-ink max-sm:p-4"
    >
      <AdminFeaturedTitle as="h2" id="featured-search-title">
        {t.title}
      </AdminFeaturedTitle>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <AdminFeaturedSearchForm locale={locale} q={q} scenario={scenario} mainAction={mainAction} />
        <p role="status" className="tnum font-semibold wrap-anywhere">
          {outcome()}
        </p>
      </div>
      {results && results.length > 0 && (
        <AdminFeaturedResults key={q} locale={locale} results={results} board={board} />
      )}
    </section>
  );
}
