import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import CouponFormLoading from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormLoading";
import CouponFormScreen from "@/app/components/vendorDashboard/vendor/coupons/couponId/CouponFormScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that the client parts of the page read.
const namespaces = ["couponForm", "coupons", "common"] as const;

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
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <Suspense fallback={<CouponFormLoading locale={locale} />}>
        <CouponFormScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
