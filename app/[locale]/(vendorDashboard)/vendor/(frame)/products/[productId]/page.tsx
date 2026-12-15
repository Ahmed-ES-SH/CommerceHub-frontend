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

type EditProductPageProps = {
  params: Promise<{ locale: string; productId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: EditProductPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "productForm");
  return { title: t.metaTitle.edit, description: t.metaDescription };
}

/*
  V5 Edit product (build notes 6): the same form loaded with one of the
  store's products. A wrong id, or another store's product, is "Page not
  found". The id is only known when the page is asked for, so Next.js needs
  params read inside Suspense; the frame stands while the page loads.
*/
export default function EditProductPage({ params, searchParams }: EditProductPageProps) {
  return (
    <Suspense fallback={<ProductFormLoading />}>
      {params.then(({ locale, productId }) => {
        if (!hasLocale(locale)) notFound();
        return (
          <TranslationsProvider messages={pickMessages(locale, namespaces)}>
            <Suspense fallback={<ProductFormLoading locale={locale} />}>
              <ProductFormScreen locale={locale} productId={productId} searchParams={searchParams} />
            </Suspense>
          </TranslationsProvider>
        );
      })}
    </Suspense>
  );
}
