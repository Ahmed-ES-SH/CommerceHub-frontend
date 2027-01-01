import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoreSections from "@/app/components/website/s/storeSlug/StoreSections";
import StoreHeader from "@/app/components/website/shared/StoreHeader";
import StoreUnavailablePage from "@/app/components/website/shared/StoreUnavailablePage";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { getStore } from "@/app/helpers/website/getStore";
import { getStores } from "@/app/helpers/website/getStores";
import { unavailableMetadata } from "@/app/helpers/website/unavailableMetadata";
import { hasLocale } from "@/app/lib/global/locales";
import { PLACEHOLDER_SLUG } from "@/app/lib/website/placeholderSlug";

// Navigations here may block on the store slug. Reading it inside Suspense
// would make them instant, but an unknown store would then stream a 200
// "soft 404" instead of a real 404, and Cache Components has no
// dynamicParams to reject it earlier. Revisit when store pages get a
// loading state worth showing or the API can check slugs before render.
export const instant = false;

// The six demo storefronts are prerendered for each locale (the parent
// [locale] layout supplies the locales).
export async function generateStaticParams() {
  const stores = (await getStores())?.data ?? [];
  if (stores.length === 0) {
    // Cache Components needs one param; the API may be down at build time.
    return [{ storeSlug: PLACEHOLDER_SLUG }];
  }
  return stores.map((store) => ({ storeSlug: store.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/s/[storeSlug]">): Promise<Metadata> {
  const { locale, storeSlug } = await params;
  if (!hasLocale(locale)) return {};
  const storefront = await getStore(storeSlug);
  if (!storefront) return {};
  if ("unavailable" in storefront) {
    return unavailableMetadata(locale, storefront.store.name);
  }
  const t = getTranslations(locale, "storefront").meta;
  return {
    title: formatMessage(t.title, { store: storefront.store.name }),
    description: storefront.store.description,
  };
}

// A store's own page (/s/{store-slug}): its open front as the page header,
// then its published landing page, section by section.
export default async function StorefrontPage({ params, searchParams }: PageProps<"/[locale]/s/[storeSlug]">) {
  const { locale, storeSlug } = await params;
  if (!hasLocale(locale)) notFound();
  const storefront = await getStore(storeSlug);
  if (!storefront) notFound();
  // A suspended store shows Store unavailable, not its own goods.
  if ("unavailable" in storefront) {
    return <StoreUnavailablePage locale={locale} name={storefront.store.name} />;
  }

  return (
    <main id="main" className="flex-1">
      <StoreHeader store={storefront.store} locale={locale} />
      <StoreSections
        store={storefront.store}
        locale={locale}
        sections={storefront.page.sections}
        searchParams={searchParams}
      />
    </main>
  );
}
