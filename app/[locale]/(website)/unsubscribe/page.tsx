import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoreUnavailableShop from "@/app/components/website/shared/StoreUnavailableShop";
import UnsubscribeMoreStores from "@/app/components/website/unsubscribe/UnsubscribeMoreStores";
import UnsubscribePage from "@/app/components/website/unsubscribe/UnsubscribePage";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { shelfProducts } from "@/app/helpers/website/getStoreProducts";
import { getStores } from "@/app/helpers/website/getStores";
import { verifyUnsubscribeLink } from "@/app/helpers/website/verifyUnsubscribeLink";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

/** The link's values travel in the address, so a navigation may wait for the request. */
export const instant = false;

const OTHER_STORES = 3;

type UnsubscribeRouteProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: UnsubscribeRouteProps): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(hasLocale(locale) ? locale : defaultLocale, "unsubscribe");
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    // The link carries one person's address: keep it out of indexes and out
    // of the address a site the visitor goes to next can read.
    robots: { index: false, follow: false },
    referrer: "no-referrer",
  };
}

// Unsubscribe (build notes 21, W6). The link is read here and its address is
// handed to the page for display only: nothing logs it and nothing stores it.
export default async function UnsubscribeRoute({ params, searchParams }: UnsubscribeRouteProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const query = await searchParams;

  // The stores are read for every link, because the button can still lead to
  // the wrong-link page. A failed read of them, or of the products, gives none.
  const [link, stores] = await Promise.all([
    verifyUnsubscribeLink({
      store: firstValue(query.store),
      email: firstValue(query.email),
      signature: firstValue(query.signature),
    }),
    getStores(),
  ]);
  const store = link.kind === "valid" ? link.store : null;
  const products = store?.state === "open" ? await shelfProducts(store.store.slug) : [];

  return (
    <UnsubscribePage
      locale={locale}
      link={link}
      products={products}
      moreStores={<UnsubscribeMoreStores locale={locale} stores={stores?.data.slice(0, OTHER_STORES) ?? []} />}
      closedShop={
        store?.state === "closed" ? <StoreUnavailableShop locale={locale} name={store.name} /> : null
      }
    />
  );
}
