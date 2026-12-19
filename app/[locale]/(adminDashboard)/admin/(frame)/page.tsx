import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AdminOverviewLoading from "@/app/components/adminDashboard/admin/AdminOverviewLoading";
import AdminOverviewScreen, {
  type AdminOverviewSearchParams,
} from "@/app/components/adminDashboard/admin/AdminOverviewScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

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
    <Suspense fallback={<AdminOverviewLoading locale={locale} />}>
      <AdminOverviewScreen locale={locale} searchParams={searchParams} />
    </Suspense>
  );
}
