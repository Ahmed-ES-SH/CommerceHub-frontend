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

type EditCouponPageProps = {
  params: Promise<{ locale: string; couponId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: EditCouponPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "couponForm");
  return { title: t.metaTitle.edit, description: t.metaDescription };
}

/*
  V14 Edit coupon (build notes 20): the same form loaded with one of the
  store's coupons. A wrong id, or another store's coupon, is "Page not found".
  The id is only known when the page is asked for, so Next.js needs params
  read inside Suspense; the frame stands while the page loads.
*/
export default function EditCouponPage({ params, searchParams }: EditCouponPageProps) {
  return (
    <Suspense fallback={<CouponFormLoading />}>
      {params.then(({ locale, couponId }) => {
        if (!hasLocale(locale)) notFound();
        return (
          <TranslationsProvider messages={pickMessages(locale, namespaces)}>
            <Suspense fallback={<CouponFormLoading locale={locale} />}>
              <CouponFormScreen locale={locale} couponId={couponId} searchParams={searchParams} />
            </Suspense>
          </TranslationsProvider>
        );
      })}
    </Suspense>
  );
}
