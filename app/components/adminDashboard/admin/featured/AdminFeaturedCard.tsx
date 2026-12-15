import AdminFeaturedActions from "@/app/components/adminDashboard/admin/featured/AdminFeaturedActions";
import AdminFeaturedCardNote from "@/app/components/adminDashboard/admin/featured/AdminFeaturedCardNote";
import AdminFeaturedPhoto from "@/app/components/adminDashboard/admin/featured/AdminFeaturedPhoto";
import AdminFeaturedPrice from "@/app/components/adminDashboard/admin/featured/AdminFeaturedPrice";
import AdminOrderStoreLabel from "@/app/components/adminDashboard/shared/AdminOrderStoreLabel";
import type { FeaturedVisibility } from "@/app/helpers/dashboard/adminFeaturedView";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeatured";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* One featured product, with the day it was featured or why shoppers don't see it. */
export default function AdminFeaturedCard({
  locale,
  product,
  visibility,
  board,
}: {
  locale: Locale;
  product: AdminFeaturedProduct;
  visibility: FeaturedVisibility;
  board: AdminFeaturedState;
}) {
  return (
    <li className="flex min-w-0 flex-col justify-between gap-3 rounded-xl border border-kerb-line p-4 max-sm:p-3">
      <div className="flex flex-col gap-2.5">
        <AdminFeaturedPhoto product={product} size="card" />
        <div>
          <h3 className="text-base leading-snug font-bold wrap-anywhere">
            <bdi>{product.name}</bdi>
          </h3>
          <AdminFeaturedPrice locale={locale} product={product} className="pt-0.5 text-[1.1rem]" />
        </div>
        <AdminOrderStoreLabel store={product.store} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-kerb-line pt-3">
        <AdminFeaturedCardNote locale={locale} product={product} visibility={visibility} />
        <AdminFeaturedActions product={product} place="now" decisions={["unfeature"]} board={board} />
      </div>
    </li>
  );
}
