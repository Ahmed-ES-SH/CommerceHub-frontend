import { useState } from "react";
import AdminFeaturedTitle from "@/app/components/adminDashboard/admin/featured/AdminFeaturedTitle";
import AdminFeaturedWaitingRow from "@/app/components/adminDashboard/admin/featured/AdminFeaturedWaitingRow";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeatured";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_FEATURED_IDS } from "@/app/lib/dashboard/adminFeaturedIds";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

const FIRST_ROWS = 3;

/* The nominations after the oldest one: three of them, and the rest behind "See all". */
export default function AdminFeaturedWaiting({
  locale,
  waiting,
  board,
}: {
  locale: Locale;
  waiting: AdminFeaturedProduct[];
  board: AdminFeaturedState;
}) {
  const t = useTranslation("featured.nominations");
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-kerb-line bg-canvas-white p-6 text-night-ink max-sm:p-4">
      <AdminFeaturedTitle as="h3" id={ADMIN_FEATURED_IDS.waitingTitle}>
        {formatPlural(t.waiting, waiting.length, locale)}
      </AdminFeaturedTitle>
      <ul className="flex flex-col divide-y divide-kerb-line">
        {(expanded ? waiting : waiting.slice(0, FIRST_ROWS)).map((product) => (
          <AdminFeaturedWaitingRow key={product.id} locale={locale} product={product} board={board} />
        ))}
      </ul>
      {waiting.length > FIRST_ROWS && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="min-h-11 cursor-pointer self-start text-[0.95rem] font-semibold underline underline-offset-4 hover:no-underline"
        >
          {expanded ? t.seeLess : formatMessage(t.seeAll, { count: formatNumber(waiting.length + 1, locale) })}
        </button>
      )}
    </div>
  );
}
