import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import VendorProductsLoading from "@/app/components/vendorDashboard/vendor/products/VendorProductsLoading";
import VendorProductsScreen, {
  type VendorProductsSearchParams,
} from "@/app/components/vendorDashboard/vendor/products/VendorProductsScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that the client parts of the page read.
const namespaces = ["vendorProducts", "stockAdjust", "common"] as const;

type VendorProductsPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: VendorProductsSearchParams;
};

export async function generateMetadata({ params }: VendorProductsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "vendorProducts");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  V4 Products (build notes 5): the seller's shelf with its filters, search,
  row menu and the archive and delete dialogs. The address is read inside the
  Suspense boundary, so the frame stands while the page loads.
*/
export default async function VendorProductsPage({
  params,
  searchParams,
}: VendorProductsPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <Suspense fallback={<VendorProductsLoading locale={locale} />}>
        <VendorProductsScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
