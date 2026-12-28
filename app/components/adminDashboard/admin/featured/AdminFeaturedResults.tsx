import AdminFeaturedResult from "@/app/components/adminDashboard/admin/featured/AdminFeaturedResult";
import PillButton from "@/app/components/global/PillButton";
import { focusFirst } from "@/app/helpers/dashboard/focusFirst";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeaturedDecisions";
import type { AdminFeaturedSearch } from "@/app/hooks/dashboard/useAdminFeaturedSearch";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_FEATURED_IDS } from "@/app/lib/dashboard/adminFeaturedIds";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The matches, a page of the server's at a time. "Show more" moves the focus to the first new one. */
export default function AdminFeaturedResults({
  locale,
  results,
  search,
  board,
}: {
  locale: Locale;
  results: AdminFeaturedProduct[];
  search: AdminFeaturedSearch;
  board: AdminFeaturedState;
}) {
  const t = useTranslation("featured.search");
  const requestFocus = useFocusRequest(focusFirst);
  const loading = search.more === "loading";
  const failed = search.more === "failed";

  async function showMore() {
    const firstNew = await search.showMore();
    if (firstNew) requestFocus([ADMIN_FEATURED_IDS.result(firstNew)]);
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <ul className="flex flex-col divide-y divide-kerb-line border-y border-kerb-line">
        {results.map((product) => (
          <AdminFeaturedResult key={product.id} locale={locale} product={product} board={board} />
        ))}
      </ul>
      <div role="alert" className={failed ? "text-[0.9rem] font-semibold text-error-brick" : "sr-only"}>
        {failed && t.moreFailed}
      </div>
      {search.hasMore && (
        <PillButton
          aria-disabled={loading}
          aria-busy={loading}
          onClick={showMore}
          className="min-h-11 self-center"
        >
          {loading ? t.moreBusy : t.more}
        </PillButton>
      )}
    </div>
  );
}
