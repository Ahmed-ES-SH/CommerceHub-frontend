import AdminFeaturedCard from "@/app/components/adminDashboard/admin/featured/AdminFeaturedCard";
import AdminFeaturedTitle from "@/app/components/adminDashboard/admin/featured/AdminFeaturedTitle";
import { featuredVisibility } from "@/app/helpers/dashboard/adminFeaturedView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeatured";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_FEATURED_IDS } from "@/app/lib/dashboard/adminFeaturedIds";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import { HOME_FEATURED_LIMIT } from "@/app/lib/global/homeFeatured";
import type { Locale } from "@/app/lib/global/locales";

/* Everything that is featured, newest first, also the products the home page leaves out. */
export default function AdminFeaturedNow({
  locale,
  featured,
  board,
}: {
  locale: Locale;
  featured: AdminFeaturedProduct[];
  board: AdminFeaturedState;
}) {
  const t = useTranslation("featured.now");
  const cards = featuredVisibility(featured);
  const hasMoreThanFit = cards.some((card) => card.visibility === "overLimit");

  return (
    <section
      aria-labelledby={ADMIN_FEATURED_IDS.nowTitle}
      className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 text-night-ink max-sm:p-4"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div className="flex flex-col gap-1">
          <AdminFeaturedTitle as="h2" id={ADMIN_FEATURED_IDS.nowTitle}>
            {t.title}
          </AdminFeaturedTitle>
          {hasMoreThanFit && (
            <p className="text-[0.94rem] text-dusk-ink">
              {formatMessage(t.limit, { count: formatNumber(HOME_FEATURED_LIMIT, locale) })}
            </p>
          )}
        </div>
        {cards.length > 0 && (
          <p className="tnum text-[0.94rem] font-semibold text-dusk-ink">
            {formatPlural(t.count, cards.length, locale)}
          </p>
        )}
      </div>
      {cards.length === 0 ? (
        <p className="rounded-xl border-2 border-dashed border-kerb-line p-6 text-dusk-ink">{t.empty}</p>
      ) : (
        <ul className="grid grid-cols-2 gap-5 max-sm:gap-3 lg:grid-cols-3 xl:grid-cols-4">
          {cards.map(({ product, visibility }) => (
            <AdminFeaturedCard
              key={product.id}
              locale={locale}
              product={product}
              visibility={visibility}
              board={board}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
