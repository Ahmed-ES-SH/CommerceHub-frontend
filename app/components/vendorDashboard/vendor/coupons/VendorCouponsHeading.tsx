import PillLink from "@/app/components/global/PillLink";
import { couponsHeadingId } from "@/app/helpers/dashboard/couponsFocus";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";
import type { Locale } from "@/app/lib/global/locales";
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
  store: VendorStore;
  noCoupons: boolean;
}) {
  const t = getTranslations(locale, "coupons").heading;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1.5">
        <h1 id={couponsHeadingId} tabIndex={-1} className="text-headline text-night-ink">
          {t.title}
        </h1>
        <p className="text-[0.98rem] text-dusk-ink">
          {richMessage(t.subtitle, { store: <bdi>{store.name}</bdi> })}
        </p>
        {store.status === "pending" && (
          <p className="text-[0.98rem] font-semibold text-night-ink">{t.waiting}</p>
        )}
      </div>
      {store.status !== "suspended" && (
        <PillLink
          href={routes.vendor.newCoupon(locale)}
          variant={noCoupons ? "line" : "accent"}
          className="min-h-11 w-full sm:w-auto"
        >
          {t.add}
        </PillLink>
      )}
    </div>
  );
}
