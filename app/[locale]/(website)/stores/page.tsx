import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import StoresFallback from "@/app/components/website/stores/StoresFallback";
import StoresListing from "@/app/components/website/stores/StoresListing";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { categoryName } from "@/app/helpers/website/categoryName";
import { findCategory, getCategories } from "@/app/helpers/website/getCategories";
import { hasLocale } from "@/app/lib/global/locales";

export async function generateMetadata({
  params,
  searchParams,
}: PageProps<"/[locale]/stores">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "directory").page;
  const { category: requestedCategory } = await searchParams;
  const category = findCategory(
    (await getCategories()) ?? [],
    typeof requestedCategory === "string" ? requestedCategory : null,
  );

  return {
    title: category
      ? formatMessage(t.metaTitleCategory, { category: categoryName(locale, category) })
      : t.metaTitle,
    description: formatMessage(t.lede, { search: t.ledeSearch }),
  };
}

// The store directory (DESIGN.md, Store Directory). ?category= and ?page=
// are read inside the Suspense boundary, so the fallback (heading row and
// the directory's empty frame) is the page's static shell.
export default async function StoresPage({ params, searchParams }: PageProps<"/[locale]/stores">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <main id="main" className="flex-1">
      <Suspense fallback={<StoresFallback locale={locale} />}>
        <StoresListing locale={locale} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
