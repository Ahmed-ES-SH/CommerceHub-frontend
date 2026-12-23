import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import VendorSampleNote from "@/app/components/vendorDashboard/shared/VendorSampleNote";
import VendorOrdersLoading from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersLoading";
import VendorOrdersScreen, {
  type VendorOrdersSearchParams,
} from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type VendorOrdersPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: VendorOrdersSearchParams;
};

export async function generateMetadata({ params }: VendorOrdersPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "vendorOrders");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  V7 Orders (build notes 7): the next order to prepare, the four numbers and
  the list with its three filters. The address is read inside the Suspense
  boundary, so the frame stands while the page loads.
*/
export default async function VendorOrdersPage({ params, searchParams }: VendorOrdersPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <>
      <VendorSampleNote />
      <Suspense fallback={<VendorOrdersLoading locale={locale} />}>
        <VendorOrdersScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
