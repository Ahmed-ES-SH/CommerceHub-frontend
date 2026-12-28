import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import PillLink from "@/app/components/global/PillLink";
import { storeAwaitsApproval } from "@/app/helpers/dashboard/couponStatus";
import { couponsHeadingId } from "@/app/helpers/dashboard/couponsFocus";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import type { SessionStore } from "@/app/lib/global/me";
import { routes } from "@/app/lib/global/routes";

/*
  The title of the page and "Add coupon" (build notes 20). A suspended store
  has no button; its banner says why. With no coupons yet the empty panel
  carries the marigold button, so this one is outlined. The title takes the
  focus when the last row goes away.
*/
export default function VendorCouponsHeading({
  locale,
  store,
  noCoupons,
}: {
  locale: Locale;
  store: Pick<SessionStore, "name" | "status">;
  noCoupons: boolean;
}) {
  const t = getTranslations(locale, "coupons").heading;

  return (
    <DashboardPageHeading
      title={
        <span id={couponsHeadingId} tabIndex={-1} className="outline-none">
          {t.title}
        </span>
      }
      description={
        <>
          <span className="block">{richMessage(t.subtitle, { store: <bdi>{store.name}</bdi> })}</span>
          {storeAwaitsApproval(store.status) && (
            <span className="block font-semibold text-night-ink">{t.waiting}</span>
          )}
        </>
      }
      action={
        store.status !== "suspended" ? (
          <PillLink
            href={routes.vendor.newCoupon(locale)}
            variant={noCoupons ? "line" : "accent"}
            className="min-h-11"
          >
            {t.add}
          </PillLink>
        ) : undefined
      }
    />
  );
}
