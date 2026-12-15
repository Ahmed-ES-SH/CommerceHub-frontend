import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AdminOverviewLoading from "@/app/components/adminDashboard/admin/AdminOverviewLoading";
import AdminOverviewScreen, {
  type AdminOverviewSearchParams,
} from "@/app/components/adminDashboard/admin/AdminOverviewScreen";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that the client parts of the page read; the status badge reads "status".
const namespaces = ["adminOverview", "status"] as const;

type AdminOverviewPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: AdminOverviewSearchParams;
};

export async function generateMetadata({ params }: AdminOverviewPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "adminOverview");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  D11 Overview (build notes 22): the open work, the money and the top stores.
  The address is read inside the screen's Suspense boundary, so the frame
  stands while the page loads.
*/
export default async function AdminOverviewPage({ params, searchParams }: AdminOverviewPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <Suspense fallback={<AdminOverviewLoading locale={locale} />}>
        <AdminOverviewScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
