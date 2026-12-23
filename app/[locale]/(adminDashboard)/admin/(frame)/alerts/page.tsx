import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AlertsLoading from "@/app/components/adminDashboard/admin/alerts/AlertsLoading";
import AlertsScreen, { type AlertsSearchParams } from "@/app/components/adminDashboard/admin/alerts/AlertsScreen";
import AdminSampleNote from "@/app/components/adminDashboard/shared/AdminSampleNote";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type AlertsPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: AlertsSearchParams;
};

export async function generateMetadata({ params }: AlertsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "alerts");
  return { title: t.metaTitle, description: t.metaDescription };
}

export default async function AlertsPage({ params, searchParams }: AlertsPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <>
      <AdminSampleNote />
      <Suspense fallback={<AlertsLoading locale={locale} part="all" />}>
        <AlertsScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}
