import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import VendorSubscribersLoading from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersLoading";
import VendorSubscribersScreen, {
  type VendorSubscribersSearchParams,
} from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that the client parts of the page read; the preview is the storefront's own section.
const namespaces = ["subscribers", "storefront"] as const;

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
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <Suspense fallback={<VendorSubscribersLoading locale={locale} />}>
        <VendorSubscribersScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
