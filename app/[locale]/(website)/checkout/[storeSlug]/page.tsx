import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SessionWatch from "@/app/components/global/SessionWatch";
import CheckoutPage from "@/app/components/website/checkout/storeSlug/CheckoutPage";
import CheckoutUnavailable from "@/app/components/website/checkout/storeSlug/CheckoutUnavailable";
import { requireSignedIn } from "@/app/helpers/global/currentUser";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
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
  const me = await requireSignedIn(locale);
  const storefront = await getStore(storeSlug);
  if (!storefront) notFound();

  return (
    <>
      <SessionWatch userId={me.id} />
      {"unavailable" in storefront ? (
        <CheckoutUnavailable locale={locale} storeName={storefront.store.name} />
      ) : (
        <CheckoutPage locale={locale} store={storefront.store} />
      )}
    </>
  );
}
