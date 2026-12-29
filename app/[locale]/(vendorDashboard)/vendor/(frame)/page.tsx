import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import VendorOverviewLoading from "@/app/components/vendorDashboard/vendor/VendorOverviewLoading";
import VendorOverviewScreen from "@/app/components/vendorDashboard/vendor/VendorOverviewScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type VendorOverviewPageProps = {
  params: Promise<{ locale: string }>;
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
  new store takes. The seller's data is read inside the Suspense boundary, so
  the frame stands while the page loads.
*/
export default async function VendorOverviewPage({ params }: VendorOverviewPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <Suspense fallback={<VendorOverviewLoading locale={locale} />}>
      <VendorOverviewScreen locale={locale} />
    </Suspense>
  );
}
