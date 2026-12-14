import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import AdminCategoriesLoading from "@/app/components/adminDashboard/admin/categories/AdminCategoriesLoading";
import AdminCategoriesScreen, {
  type AdminCategoriesSearchParams,
} from "@/app/components/adminDashboard/admin/categories/AdminCategoriesScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

type AdminCategoriesPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: AdminCategoriesSearchParams;
};

export async function generateMetadata({ params }: AdminCategoriesPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "categories");
  return { title: t.metaTitle, description: t.metaDescription };
}

/*
  D4 Categories (build notes 14): the form with its preview, and the two
  levels of categories. The address is read inside the screen's Suspense
  boundary, so the frame stands while the page loads.
*/
export default async function AdminCategoriesPage({ params, searchParams }: AdminCategoriesPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, ["categories"])}>
      <Suspense fallback={<AdminCategoriesLoading />}>
        <AdminCategoriesScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
