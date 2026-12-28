import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import AdminFeaturedLoading from "@/app/components/adminDashboard/admin/featured/AdminFeaturedLoading";
import AdminFeaturedScreen from "@/app/components/adminDashboard/admin/featured/AdminFeaturedScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

type AdminFeaturedPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: AdminFeaturedPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "featured");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  D10 Featured products (build notes 14): the sellers' nominations, what the
  home page features now, and the search to feature any product. The lists
  are read inside Suspense, so the frame stands while they load.
*/
export default async function AdminFeaturedPage({ params }: AdminFeaturedPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <Suspense fallback={<AdminFeaturedLoading />}>
      <AdminFeaturedScreen locale={locale} />
    </Suspense>
  );
}
