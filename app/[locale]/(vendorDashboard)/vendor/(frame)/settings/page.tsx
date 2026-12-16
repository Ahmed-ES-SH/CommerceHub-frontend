import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import VendorSettingsLoading from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsLoading";
import VendorSettingsScreen, {
  type VendorSettingsSearchParams,
} from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that the client parts of the page read. The images and the rules of
// every field use the words of Create store; "status" names the store's status.
const namespaces = ["storeSettings", "createStore", "status"] as const;

type VendorSettingsPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: VendorSettingsSearchParams;
};

export async function generateMetadata({ params }: VendorSettingsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "storeSettings");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  V10 Store settings (build notes 08): the details a seller may change, the
  photo and the logo, where shoppers see the store, its status and Delete
  store. The state switch in the address is read inside the Suspense boundary,
  so the frame stands while the page loads.
*/
export default async function VendorSettingsPage({ params, searchParams }: VendorSettingsPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <Suspense fallback={<VendorSettingsLoading locale={locale} />}>
        <VendorSettingsScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
