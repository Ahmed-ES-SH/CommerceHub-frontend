import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import VendorBalanceLoading from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceLoading";
import VendorBalanceScreen, {
  type VendorBalanceSearchParams,
} from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that the client parts of the page read.
const namespaces = ["vendorBalance"] as const;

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
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <Suspense fallback={<VendorBalanceLoading locale={locale} />}>
        <VendorBalanceScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
