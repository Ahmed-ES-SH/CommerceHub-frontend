import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import AdminFeaturedLoading from "@/app/components/adminDashboard/admin/featured/AdminFeaturedLoading";
import AdminFeaturedScreen, {
  type AdminFeaturedSearchParams,
} from "@/app/components/adminDashboard/admin/featured/AdminFeaturedScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

type AdminFeaturedPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: AdminFeaturedSearchParams;
};

export async function generateMetadata({ params }: AdminFeaturedPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "featured");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  D10 Featured products (build notes 14): the sellers' nominations, what the
  home page features now, and the search to feature any product. The address
  is read inside the screen's Suspense boundary, so the frame stands while
  the page loads.
*/
export default async function AdminFeaturedPage({ params, searchParams }: AdminFeaturedPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, ["featured"])}>
      <Suspense fallback={<AdminFeaturedLoading />}>
        <AdminFeaturedScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
