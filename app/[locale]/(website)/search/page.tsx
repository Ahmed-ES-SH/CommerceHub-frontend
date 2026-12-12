import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import SearchFallback from "@/app/components/website/search/SearchFallback";
import SearchResults from "@/app/components/website/search/SearchResults";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { hasLocale } from "@/app/lib/global/locales";

export async function generateMetadata({ params }: PageProps<"/[locale]/search">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const t = getTranslations(locale, "search");
  return { title: t.metaTitle, description: t.lede };
}

// Search results (DESIGN.md, Extending the System). `?q=` and `?page=` are
// the source of truth and are read inside the Suspense boundary, so every
// search renders at request time; the fallback is the static shell.
export default async function SearchPage({ params, searchParams }: PageProps<"/[locale]/search">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <main id="main" className="flex-1">
      <Suspense fallback={<SearchFallback />}>
        <SearchResults locale={locale} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
