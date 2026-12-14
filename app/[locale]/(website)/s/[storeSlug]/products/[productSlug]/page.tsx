import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductBagWorks from "@/app/components/website/s/storeSlug/products/productSlug/ProductBagWorks";
import ProductDescription from "@/app/components/website/s/storeSlug/products/productSlug/ProductDescription";
import MoreFromStore from "@/app/components/website/s/storeSlug/products/productSlug/MoreFromStore";
import ProductStoreBand from "@/app/components/website/s/storeSlug/products/productSlug/ProductStoreBand";
import ProductWindow from "@/app/components/website/s/storeSlug/products/productSlug/ProductWindow";
import StoreBreadcrumb from "@/app/components/website/shared/StoreBreadcrumb";
import StoreUnavailablePage from "@/app/components/website/shared/StoreUnavailablePage";
import TranslationsProvider from "@/app/components/global/TranslationsProvider";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { pickMessages } from "@/app/helpers/global/pickMessages";
import { getProduct } from "@/app/helpers/website/getProduct";
import { getAllProductParams } from "@/app/helpers/website/getAllProductParams";
import { getStoreProducts } from "@/app/helpers/website/getStoreProducts";
import { unavailableMetadata } from "@/app/helpers/website/unavailableMetadata";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { hasLocale } from "@/app/lib/global/locales";

export const instant = false;

export async function generateStaticParams() {
  return getAllProductParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/s/[storeSlug]/products/[productSlug]">): Promise<Metadata> {
  const { locale, storeSlug, productSlug } = await params;
  if (!hasLocale(locale)) return {};
  const product = await getProduct(storeSlug, productSlug);
  if (!product) return {};
  if ("unavailable" in product) {
    return unavailableMetadata(locale, product.store.name);
  }
  const meta = getTranslations(locale, "product");
  return {
    title: `${product.name} — ${product.store.name} — CommerceHub`,
    description: product.description || meta.metaDescription,
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/[locale]/s/[storeSlug]/products/[productSlug]">) {
  const { locale, storeSlug, productSlug } = await params;
  if (!hasLocale(locale)) notFound();
  const product = await getProduct(storeSlug, productSlug);
  if (!product) notFound();
  // A suspended store shows Store unavailable, not a missing product.
  if ("unavailable" in product) {
    return <StoreUnavailablePage locale={locale} name={product.store.name} />;
  }
  const storeProducts = await getStoreProducts(storeSlug);
  const moreProducts = (storeProducts?.data ?? []).filter(({ id }) => id !== product.id).slice(0, 4);
  const productCount = storeProducts?.meta.total ?? 0;

  return (
    <TranslationsProvider messages={pickMessages(locale, ["product"])}>
      <main id="main" className="site-wrap flex-1 py-8 max-sm:py-5" style={storeThemeStyle(product.store.theme)}>
        <div className="flex flex-col gap-7">
          <StoreBreadcrumb store={product.store} locale={locale} productName={product.name} mobileStoreOnly />
          <ProductStoreBand product={product} locale={locale} />
          <ProductWindow product={product} locale={locale} />
          <div aria-hidden="true" className="kerb -ms-2.5 -me-2.5" />
          <div className="grid grid-cols-1 items-stretch gap-6 min-[1080px]:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col">
              <ProductDescription
                description={product.description}
                image={product.images[1] ?? product.images[0] ?? null}
                locale={locale}
              />
              <div aria-hidden="true" className="h-3 rounded-b-sm bg-night-ink" />
            </div>
            <ProductBagWorks store={product.store} locale={locale} />
          </div>
          <MoreFromStore products={moreProducts} productCount={productCount} store={product.store} locale={locale} />
        </div>
      </main>
    </TranslationsProvider>
  );
}
