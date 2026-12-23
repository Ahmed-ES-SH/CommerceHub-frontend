import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import VendorSampleNote from "@/app/components/vendorDashboard/shared/VendorSampleNote";
import VendorSubscribersLoading from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersLoading";
import VendorSubscribersScreen, {
  type VendorSubscribersSearchParams,
} from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type VendorSubscribersPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: VendorSubscribersSearchParams;
};

export async function generateMetadata({ params }: VendorSubscribersPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "subscribers");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  V15 Subscribers (build notes 21): the number, the list and the file for the
  seller's own email tool. The address is read inside the Suspense boundary, so
  the frame stands while the page loads.
*/
export default async function VendorSubscribersPage({ params, searchParams }: VendorSubscribersPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <>
      <VendorSampleNote />
      <Suspense fallback={<VendorSubscribersLoading locale={locale} />}>
        <VendorSubscribersScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
