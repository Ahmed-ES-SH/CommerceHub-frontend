import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import CheckoutPage from "@/app/components/website/checkout/storeSlug/CheckoutPage";
import CheckoutUnavailable from "@/app/components/website/checkout/storeSlug/CheckoutUnavailable";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { getStore } from "@/app/helpers/website/getStore";
import { hasLocale } from "@/app/lib/global/locales";

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/checkout/[storeSlug]">): Promise<Metadata> {
  const { locale, storeSlug } = await params;
  if (!hasLocale(locale)) return {};
  const storefront = await getStore(storeSlug);
  if (!storefront) return {};
  const t = getTranslations(locale, "checkout");
  if ("unavailable" in storefront) {
    return { title: formatMessage(t.unavailableTitle, { store: storefront.store.name }) };
  }
  return {
    title: formatMessage(t.title, { store: storefront.store.name }),
    description: storefront.store.description,
  };
}

export default async function CheckoutRoute({
  params,
}: PageProps<"/[locale]/checkout/[storeSlug]">) {
  const { locale, storeSlug } = await params;
  if (!hasLocale(locale)) notFound();
  const storefront = await getStore(storeSlug);
  if (!storefront) notFound();

  return (
    <TranslationsProvider messages={pickMessages(locale, ["checkout"])}>
      {"unavailable" in storefront ? (
        <CheckoutUnavailable locale={locale} storeName={storefront.store.name} />
      ) : (
        <CheckoutPage locale={locale} store={storefront.store} />
      )}
    </TranslationsProvider>
  );
}
