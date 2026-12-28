import AdminFeaturedActions from "@/app/components/adminDashboard/admin/featured/AdminFeaturedActions";
import AdminFeaturedFacts from "@/app/components/adminDashboard/admin/featured/AdminFeaturedFacts";
import AdminFeaturedPhoto from "@/app/components/adminDashboard/admin/featured/AdminFeaturedPhoto";
import AdminFeaturedPrice from "@/app/components/adminDashboard/admin/featured/AdminFeaturedPrice";
import AdminFeaturedStoreCount from "@/app/components/adminDashboard/admin/featured/AdminFeaturedStoreCount";
import AdminOrderStoreLabel from "@/app/components/adminDashboard/shared/AdminOrderStoreLabel";
import { storeFeaturedCount } from "@/app/helpers/dashboard/adminFeaturedView";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeaturedDecisions";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* One more nomination. The buttons go under the product where the row is too narrow for both. */
export default function AdminFeaturedWaitingRow({
  locale,
  product,
  board,
}: {
  locale: Locale;
  product: AdminFeaturedProduct;
  board: AdminFeaturedState;
}) {
  const storeCount = storeFeaturedCount(board.lists.featured, product.store.slug);

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
      <div className="flex min-w-0 flex-1 basis-64 items-start gap-4">
        <AdminFeaturedPhoto product={product} size="detail" />
        <div className="flex min-w-0 flex-col gap-1 wrap-anywhere">
          <h4 className="text-[1rem] leading-tight font-bold">
            <bdi>{product.name}</bdi>
          </h4>
          <AdminFeaturedPrice locale={locale} product={product} className="text-[1rem]" />
          <AdminOrderStoreLabel store={product.store} />
          <AdminFeaturedFacts
            locale={locale}
            product={product}
            className="flex flex-wrap gap-x-3 gap-y-0.5 text-[0.82rem] leading-snug text-dusk-ink"
          />
          <AdminFeaturedStoreCount
            locale={locale}
            storeName={product.store.name}
            count={storeCount.count}
            total={storeCount.total}
            className="text-[0.82rem]"
          />
        </div>
      </div>
      <AdminFeaturedActions product={product} place="waiting" decisions={["approve", "reject"]} board={board} />
    </li>
  );
}
