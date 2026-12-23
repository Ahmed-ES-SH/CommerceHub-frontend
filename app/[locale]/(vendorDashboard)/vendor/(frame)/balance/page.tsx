import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import VendorSampleNote from "@/app/components/vendorDashboard/shared/VendorSampleNote";
import VendorBalanceLoading from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceLoading";
import VendorBalanceScreen, {
  type VendorBalanceSearchParams,
} from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type VendorBalancePageProps = {
  params: Promise<{ locale: string }>;
  searchParams: VendorBalanceSearchParams;
};

export async function generateMetadata({ params }: VendorBalancePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "vendorBalance");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  V9 Balance (build notes 09): what the store has earned, what is on hold,
  how it adds up and the history. The address is read inside the Suspense
  boundary, so the frame stands while the page loads.
*/
export default async function VendorBalancePage({ params, searchParams }: VendorBalancePageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <>
      <VendorSampleNote />
      <Suspense fallback={<VendorBalanceLoading locale={locale} />}>
        <VendorBalanceScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
