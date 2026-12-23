import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import VendorSampleNote from "@/app/components/vendorDashboard/shared/VendorSampleNote";
import CouponFormLoading from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormLoading";
import CouponFormScreen from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type NewCouponPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: NewCouponPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "couponForm");
  return { title: t.metaTitle.new, description: t.metaDescription };
}

/*
  V14 Add coupon (build notes 20): the empty coupon form. The address's
  "?mock=" switch opens the same states as the edit page.
*/
export default async function NewCouponPage({ params, searchParams }: NewCouponPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <>
      <VendorSampleNote />
      <Suspense fallback={<CouponFormLoading locale={locale} />}>
        <CouponFormScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
