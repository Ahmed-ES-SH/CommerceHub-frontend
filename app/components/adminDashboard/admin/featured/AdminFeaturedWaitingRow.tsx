import AdminFeaturedActions from "@/app/components/adminDashboard/admin/featured/AdminFeaturedActions";
import AdminFeaturedNominatedDate from "@/app/components/adminDashboard/admin/featured/AdminFeaturedNominatedDate";
import AdminFeaturedPhoto from "@/app/components/adminDashboard/admin/featured/AdminFeaturedPhoto";
import AdminFeaturedPrice from "@/app/components/adminDashboard/admin/featured/AdminFeaturedPrice";
import AdminOrderStoreLabel from "@/app/components/adminDashboard/shared/AdminOrderStoreLabel";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeatured";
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
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
      <div className="flex min-w-0 flex-1 basis-64 items-center gap-4">
        <AdminFeaturedPhoto product={product} size="item" />
        <div className="flex min-w-0 flex-col gap-1.5">
          <h4 className="text-[1.04rem] leading-tight font-bold">
            <bdi>{product.name}</bdi>
          </h4>
          <AdminFeaturedPrice locale={locale} product={product} className="text-[1.05rem]" />
          <AdminOrderStoreLabel store={product.store} />
          <AdminFeaturedNominatedDate locale={locale} product={product} className="text-[0.84rem] text-dusk-ink" />
        </div>
      </div>
      <AdminFeaturedActions product={product} place="waiting" decisions={["approve", "reject"]} board={board} />
    </li>
  );
}
