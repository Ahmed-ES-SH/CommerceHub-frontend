import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import StoreUnavailableShop from "@/app/components/website/shared/StoreUnavailableShop";
import UnsubscribeMoreStores from "@/app/components/website/unsubscribe/UnsubscribeMoreStores";
import UnsubscribePage from "@/app/components/website/unsubscribe/UnsubscribePage";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { shelfProducts } from "@/app/helpers/website/getStoreProducts";
import { getStores } from "@/app/helpers/website/getStores";
import { verifyUnsubscribeLink, type UnsubscribeLink } from "@/app/helpers/website/verifyUnsubscribeLink";
import { defaultLocale, hasLocale } from "@/app/lib/global/locales";

/** The link's values travel in the address, so a navigation may wait for the request. */
export const instant = false;

const OTHER_STORES = 3;

type UnsubscribeRouteProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/** The name of a store that still has a shopfront to show: a deleted store has none. */
function storeNameOf(link: UnsubscribeLink): string | null {
  if (!link.valid) return null;
  if (link.store.state === "active") return link.store.store.name;
  if (link.store.state === "suspended") return link.store.name;
  return null;
}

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
// UI only: a sample helper stands in for POST /api/newsletter/unsubscribe.
export default async function UnsubscribeRoute({ params, searchParams }: UnsubscribeRouteProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const query = await searchParams;
  const link = verifyUnsubscribeLink({
    store: firstValue(query.store),
    email: firstValue(query.email),
    signature: firstValue(query.signature),
  });

  const openStore = link.valid && link.store.state === "active" ? link.store.store : null;
  const [products, stores] = await Promise.all([
    openStore ? shelfProducts(openStore.slug) : Promise.resolve([]),
    getStores(),
  ]);
  const closedName = storeNameOf(link);
  const showMoreStores = !link.valid || getMockScenario(query) === "invalid";

  return (
    <TranslationsProvider messages={pickMessages(locale, ["unsubscribe"])}>
      <UnsubscribePage
        locale={locale}
        link={link}
        products={products}
        moreStores={
          showMoreStores ? (
            <UnsubscribeMoreStores locale={locale} stores={stores.data.slice(0, OTHER_STORES)} />
          ) : null
        }
        closedShop={
          closedName ? <StoreUnavailableShop locale={locale} name={closedName} /> : null
        }
      />
    </TranslationsProvider>
  );
}
