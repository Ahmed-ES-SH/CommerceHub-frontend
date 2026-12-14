import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import ProductFormLoading from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormLoading";
import ProductFormScreen from "@/app/components/vendorDashboard/vendor/products/productId/ProductFormScreen";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { hasLocale } from "@/app/lib/global/locales";

// The texts that the client parts of the page read.
const namespaces = ["productForm", "stockAdjust", "common"] as const;

type NewProductPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: NewProductPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "productForm");
  return { title: t.metaTitle.new, description: t.metaDescription };
}

/*
  V5 Add product (build notes 6): the empty product form. The address's
  "?mock=" switch opens the same states as the edit page.
*/
export default async function NewProductPage({ params, searchParams }: NewProductPageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, namespaces)}>
      <Suspense fallback={<ProductFormLoading locale={locale} />}>
        <ProductFormScreen locale={locale} searchParams={searchParams} />
      </Suspense>
    </TranslationsProvider>
  );
}
