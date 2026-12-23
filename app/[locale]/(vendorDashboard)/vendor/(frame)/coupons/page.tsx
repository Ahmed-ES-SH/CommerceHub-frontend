import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import VendorSampleNote from "@/app/components/vendorDashboard/shared/VendorSampleNote";
import VendorCouponsLoading from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsLoading";
import VendorCouponsScreen, {
  type VendorCouponsSearchParams,
} from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type VendorCouponsPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: VendorCouponsSearchParams;
};

export async function generateMetadata({ params }: VendorCouponsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "coupons");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  V13 Coupons (build notes 20): the last order with a coupon, the numbers and
  the list. The address is read inside the Suspense boundary, so the frame
  stands while the page loads.
*/
export default async function VendorCouponsPage({ params, searchParams }: VendorCouponsPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <>
      <VendorSampleNote />
      <Suspense fallback={<VendorCouponsLoading locale={locale} />}>
        <VendorCouponsScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
