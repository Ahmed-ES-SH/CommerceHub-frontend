import { notFound } from "next/navigation";
import FreshVisit from "@/app/components/global/FreshVisit";
import CouponForm from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponForm";
import CouponFormFailure from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormFailure";
import CouponFormNotice from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormNotice";
import { getCouponForm } from "@/app/helpers/dashboard/getCouponForm";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  Loads the coupon, then hands it to the client form. A wrong id, or another
  store's coupon, is the same "Page not found" as a missing page. A suspended
  store can look at its coupons, but has nothing to see on "Add coupon".
*/
export default async function CouponFormScreen({
  locale,
  couponId = null,
  searchParams,
}: {
  locale: Locale;
  /** Left out for a new coupon. */
  couponId?: string | null;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireStoreOwner(locale);
  const scenario = getMockScenario(await searchParams);
  const outcome = await getCouponForm(couponId, scenario);

  if (!outcome.ok) {
    if (outcome.code === "NOT_FOUND") notFound();
    return <CouponFormFailure />;
  }
  if (!outcome.data.coupon && outcome.data.store_status === "suspended") {
    const t = getTranslations(locale, "couponForm").suspended;
    return <CouponFormNotice locale={locale} title={t.title} body={t.body} />;
  }

  return (
    <FreshVisit>
      <CouponForm locale={locale} data={outcome.data} scenario={scenario} />
    </FreshVisit>
  );
}
