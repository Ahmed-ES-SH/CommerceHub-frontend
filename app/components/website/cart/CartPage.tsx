"use client";

import CartAdjustmentNotice from "@/app/components/website/cart/CartAdjustmentNotice";
import CartEmptyState from "@/app/components/website/cart/CartEmptyState";
import CartStoreSections from "@/app/components/website/cart/CartStoreSections";
import MoreStores from "@/app/components/website/shared/MoreStores";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useCartPage } from "@/app/hooks/website/useCartPage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

export default function CartPage({ locale }: { locale: Locale }) {
  const t = useTranslation("cart");
  const page = useCartPage(locale);
  const { cart, session, resolved, removedProduct } = page;
  const showLede = page.scenario !== "empty" && (!cart.hydrated || resolved.stores.length > 0);

  return (
    <main id="main" className="flex-1">
      <header className="awning focus-on-dark z-2 py-10">
        <div className="site-wrap flex flex-col gap-2">
          <h1 id="cart-heading" tabIndex={-1} className="text-display">
            {t.title}
          </h1>
          {showLede && <p className="max-w-[52ch] text-lg text-awning-mist">{t.lede}</p>}
        </div>
      </header>
      <div className="site-wrap py-10 sm:py-12">
        <div className="flex flex-col gap-8">
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {removedProduct && richMessage(t.removedAnnouncement, { product: <bdi>{removedProduct}</bdi> })}
          </div>
          {!cart.hydrated ? (
            <p className="rounded-xl bg-canvas-white p-8 text-center text-dusk-ink" role="status">
              {t.loading}
            </p>
          ) : resolved.stores.length === 0 ? (
            <CartEmptyState locale={locale} />
          ) : (
            <>
              <CartAdjustmentNotice adjustments={resolved.adjustments} />
              <CartStoreSections
                stores={resolved.stores}
                locale={locale}
                signedOut={session.status === "signedOut"}
                onChange={(storeSlug, variantId, quantity) =>
                  cart.setQty(storeSlug, variantId, quantity)
                }
                onRemove={page.removeLine}
              />
              <MoreStores
                id="cart-more-stores"
                title={t.moreStoresTitle}
                visitLabel={t.visit}
                stores={resolved.recommendations}
                locale={locale}
              />
            </>
          )}
        </div>
      </div>
    </main>
  );
}
