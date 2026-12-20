import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AdminStoresLoading from "@/app/components/adminDashboard/admin/stores/AdminStoresLoading";
import AdminStoresScreen, {
  type AdminStoresSearchParams,
} from "@/app/components/adminDashboard/admin/stores/AdminStoresScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type AdminStoresPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: AdminStoresSearchParams;
};

export async function generateMetadata({ params }: AdminStoresPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "adminStores");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  D2 Stores (build notes 11): the review queue and the list of every store.
  The address is read inside the screen's Suspense boundaries, so the frame
  stands while the page loads.
*/
export default async function AdminStoresPage({ params, searchParams }: AdminStoresPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <Suspense fallback={<AdminStoresLoading locale={locale} part="all" />}>
      <AdminStoresScreen locale={locale} searchParams={searchParams} />
    </Suspense>
  );
}
