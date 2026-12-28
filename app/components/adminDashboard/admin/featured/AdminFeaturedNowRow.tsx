import AdminFeaturedActions from "@/app/components/adminDashboard/admin/featured/AdminFeaturedActions";
import AdminFeaturedNowNote from "@/app/components/adminDashboard/admin/featured/AdminFeaturedNowNote";
import AdminFeaturedPhoto from "@/app/components/adminDashboard/admin/featured/AdminFeaturedPhoto";
import AdminFeaturedPrice from "@/app/components/adminDashboard/admin/featured/AdminFeaturedPrice";
import AdminOrderStoreLabel from "@/app/components/adminDashboard/shared/AdminOrderStoreLabel";
import type { FeaturedVisibility } from "@/app/helpers/dashboard/adminFeaturedView";
import type { AdminFeaturedState } from "@/app/hooks/dashboard/useAdminFeaturedDecisions";
import type { AdminFeaturedProduct } from "@/app/lib/dashboard/adminFeaturedTypes";
import type { Locale } from "@/app/lib/global/locales";

/* One featured product as a dense row, with the two facts that move to a second line on phones. */
export default function AdminFeaturedNowRow({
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
    <li className="grid min-h-16 grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 py-2 lg:grid-cols-[48px_minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
      <AdminFeaturedPhoto product={product} size="row" />
      <div className="min-w-0">
        <h3 className="text-[0.95rem] leading-snug font-bold wrap-anywhere">
          <bdi>{product.name}</bdi>
        </h3>
        <AdminFeaturedPrice locale={locale} product={product} className="text-[0.95rem]" />
        <div className="mt-1 flex flex-col gap-1 lg:hidden">
          <AdminOrderStoreLabel store={product.store} size={24} />
          <AdminFeaturedNowNote locale={locale} product={product} visibility={visibility} />
        </div>
      </div>
      <div className="hidden min-w-0 lg:block">
        <AdminOrderStoreLabel store={product.store} size={24} />
      </div>
      <div className="hidden min-w-0 lg:block">
        <AdminFeaturedNowNote locale={locale} product={product} visibility={visibility} />
      </div>
      <div className="justify-self-end">
        <AdminFeaturedActions product={product} place="now" decisions={["unfeature"]} board={board} />
      </div>
    </li>
  );
}
