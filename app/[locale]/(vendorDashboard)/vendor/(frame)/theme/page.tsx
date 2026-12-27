import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import StoreThemeLoading from "@/app/components/vendorDashboard/vendor/theme/StoreThemeLoading";
import StoreThemeScreen from "@/app/components/vendorDashboard/vendor/theme/StoreThemeScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type VendorStoreThemePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: VendorStoreThemePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "storeTheme");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  V12 Store theme (build notes 19): the store's color and typeface, with a
  preview of everything that carries them. The store is read inside the
  Suspense boundary, so the frame stands while the page loads.
*/
export default async function VendorStoreThemePage({ params }: VendorStoreThemePageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <Suspense fallback={<StoreThemeLoading locale={locale} />}>
      <StoreThemeScreen locale={locale} />
    </Suspense>
  );
}
