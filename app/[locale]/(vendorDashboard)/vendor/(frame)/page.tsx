import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import VendorOverviewLoading from "@/app/components/vendorDashboard/vendor/VendorOverviewLoading";
import VendorOverviewScreen, {
  type VendorOverviewSearchParams,
} from "@/app/components/vendorDashboard/vendor/VendorOverviewScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that the client parts of the page read.
const namespaces = ["vendorOverview", "status"] as const;

type VendorOverviewPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: VendorOverviewSearchParams;
};

export async function generateMetadata({
  params,
}: VendorOverviewPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "vendorOverview");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  V3 Overview (build notes 04): the seller's orders, balance and the steps a
  brand new store takes. The state switch in the address is read inside the
  Suspense boundary, so the frame stands while the page loads.
*/
export default async function VendorOverviewPage({
  params,
  searchParams,
}: VendorOverviewPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <Suspense fallback={<VendorOverviewLoading locale={locale} />}>
        <VendorOverviewScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
