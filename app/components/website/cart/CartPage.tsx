"use client";

import CartAdjustmentNotice from "@/app/components/website/cart/CartAdjustmentNotice";
import CartAwning from "@/app/components/website/cart/CartAwning";
import CartMoreProducts from "@/app/components/website/cart/CartMoreProducts";
import CartOverview from "@/app/components/website/cart/CartOverview";
import CartProducts from "@/app/components/website/cart/CartProducts";
import CartStoreSections from "@/app/components/website/cart/CartStoreSections";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useCartPage } from "@/app/hooks/website/useCartPage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

export default function CartPage({ locale, featured }: { locale: Locale; featured: ProductCard[] }) {
  const t = useTranslation("cart");
  const page = useCartPage(locale);
  const { cart, session, resolved, removedProduct } = page;
  const empty = cart.hydrated && resolved.stores.length === 0;
  const showLede = page.scenario !== "empty" && (!cart.hydrated || resolved.stores.length > 0);

  return (
    <main id="main" className="flex-1">
      <CartAwning locale={locale} empty={empty} showLede={showLede} />
      <div className="site-wrap pt-12 pb-8">
        <div className="flex flex-col gap-8">
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {removedProduct && richMessage(t.removedAnnouncement, { product: <bdi>{removedProduct}</bdi> })}
          </div>
          {!cart.hydrated ? (
            <p className="rounded-xl bg-canvas-white p-8 text-center text-dusk-ink" role="status">
              {t.loading}
            </p>
          ) : resolved.stores.length === 0 ? (
            <CartProducts title={t.featuredTitle} products={featured} locale={locale} />
          ) : (
            <>
              <CartAdjustmentNotice adjustments={resolved.adjustments} />
              {resolved.stores.length >= 2 && (
                <CartOverview
                  bagCount={resolved.stores.length}
                  amount={resolved.bagsSubtotal}
                  locale={locale}
                  signedOut={session.status === "signedOut"}
                />
              )}
              <CartStoreSections
                stores={resolved.stores}
                locale={locale}
                signedOut={session.status === "signedOut"}
                onChange={(storeSlug, variantId, quantity) =>
                  cart.setQty(storeSlug, variantId, quantity)
                }
                onRemove={page.removeLine}
              />
              <CartMoreProducts
                featured={featured}
                bagStoreSlugs={resolved.stores.map(({ storeSlug }) => storeSlug)}
                locale={locale}
              />
            </>
          )}
        </div>
      </div>
    </main>
  );
}
