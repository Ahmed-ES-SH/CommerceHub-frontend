import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import StoreThemeLoading from "@/app/components/vendorDashboard/vendor/theme/StoreThemeLoading";
import StoreThemeScreen, {
  type StoreThemeSearchParams,
} from "@/app/components/vendorDashboard/vendor/theme/StoreThemeScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// "createStore" names the colors and the typefaces; "storefront" has the words
// of the newsletter box in the preview.
const namespaces = ["storeTheme", "createStore", "storefront"] as const;

type VendorStoreThemePageProps = {
  params: Promise<{ locale: string }>;
  searchParams: StoreThemeSearchParams;
};

export async function generateMetadata({ params }: VendorStoreThemePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "storeTheme");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  V12 Store theme (build notes 19): the store's color and typeface, with a
  preview of everything that carries them.
*/
export default async function VendorStoreThemePage({ params, searchParams }: VendorStoreThemePageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <Suspense fallback={<StoreThemeLoading locale={locale} />}>
        <StoreThemeScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
