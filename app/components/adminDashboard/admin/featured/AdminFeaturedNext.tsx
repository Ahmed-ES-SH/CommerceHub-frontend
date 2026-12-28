import AdminFeaturedActions from "@/app/components/adminDashboard/admin/featured/AdminFeaturedActions";
import AdminFeaturedFacts from "@/app/components/adminDashboard/admin/featured/AdminFeaturedFacts";
import AdminFeaturedPhoto from "@/app/components/adminDashboard/admin/featured/AdminFeaturedPhoto";
import AdminFeaturedPrice from "@/app/components/adminDashboard/admin/featured/AdminFeaturedPrice";
import AdminFeaturedStoreCount from "@/app/components/adminDashboard/admin/featured/AdminFeaturedStoreCount";
import AdminFeaturedTitle from "@/app/components/adminDashboard/admin/featured/AdminFeaturedTitle";
import AdminOrderStoreLabel from "@/app/components/adminDashboard/shared/AdminOrderStoreLabel";
import { storeFeaturedCount } from "@/app/helpers/dashboard/adminFeaturedView";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeaturedDecisions";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { ADMIN_FEATURED_IDS } from "@/app/lib/dashboard/adminFeaturedIds";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The nomination that waits longest, in the dark panel with the page's one marigold button. */
export default function AdminFeaturedNext({
  locale,
  product,
  board,
}: {
  locale: Locale;
  product: AdminFeaturedProduct;
  board: AdminFeaturedState;
}) {
  const t = useTranslation("featured.nominations");
  const storeCount = storeFeaturedCount(board.lists.featured, product.store.slug);

  return (
    <article className="focus-on-dark flex flex-col gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4">
      <AdminFeaturedTitle as="h3" id={ADMIN_FEATURED_IDS.nextTitle}>
        {t.next}
      </AdminFeaturedTitle>
      <div className="flex flex-wrap items-start gap-6">
        <AdminFeaturedPhoto product={product} size="panel" />
        <div className="flex min-w-0 flex-1 basis-56 flex-col gap-2.5 wrap-anywhere">
          <p className="font-heading text-[1.25rem] leading-tight font-extrabold [font-stretch:118%]">
            <bdi>{product.name}</bdi>
          </p>
          <AdminFeaturedPrice locale={locale} product={product} className="text-[1.35rem] text-ink-light" />
          <AdminOrderStoreLabel store={product.store} />
          {product.description && (
            <p className="text-[0.93rem] leading-snug text-ink-light">
              <bdi>{product.description}</bdi>
            </p>
          )}
          <AdminFeaturedFacts locale={locale} product={product} className="flex flex-col gap-1 text-[0.88rem] leading-snug text-ink-light" />
          <AdminFeaturedStoreCount
            locale={locale}
            storeName={product.store.name}
            count={storeCount.count}
            total={storeCount.total}
            tone="dark"
          />
          <div className="pt-1">
            <AdminFeaturedActions product={product} place="next" decisions={["approve", "reject"]} board={board} />
          </div>
        </div>
      </div>
    </article>
  );
}
