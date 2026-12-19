import { useState } from "react";
import AdminFeaturedResult from "@/app/components/adminDashboard/admin/featured/AdminFeaturedResult";
import PillButton from "@/app/components/global/PillButton";
import { focusFirst } from "@/app/helpers/dashboard/focusFirst";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeatured";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_FEATURED_IDS } from "@/app/lib/dashboard/adminFeaturedIds";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

const RESULTS_STEP = 6;

/* Six matches, and six more with each "Show more". The focus then goes to the first new one. */
export default function AdminFeaturedResults({
  locale,
  results,
  board,
}: {
  locale: Locale;
  results: AdminFeaturedProduct[];
  board: AdminFeaturedState;
}) {
  const t = useTranslation("featured.search");
  const requestFocus = useFocusRequest(focusFirst);
  const [visible, setVisible] = useState(RESULTS_STEP);

  function showMore() {
    setVisible(visible + RESULTS_STEP);
    requestFocus([ADMIN_FEATURED_IDS.result(results[visible].id)]);
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <ul className="flex flex-col divide-y divide-kerb-line border-y border-kerb-line">
        {results.slice(0, visible).map((product) => (
          <AdminFeaturedResult key={product.id} locale={locale} product={product} board={board} />
        ))}
      </ul>
      {results.length > visible && (
        <PillButton onClick={showMore} className="min-h-11 self-center">
          {t.more}
        </PillButton>
      )}
    </div>
  );
}
