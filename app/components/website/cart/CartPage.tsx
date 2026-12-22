"use client";

import CartAwning from "@/app/components/website/cart/CartAwning";
import CartContents from "@/app/components/website/cart/CartContents";
import CartNoLongerSold from "@/app/components/website/cart/CartNoLongerSold";
import CartMergeNotice from "@/app/components/website/shared/CartMergeNotice";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useCartPage } from "@/app/hooks/website/useCartPage";
import type { ProductCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

export default function CartPage({ locale, featured }: { locale: Locale; featured: ProductCard[] }) {
  const t = useTranslation("cart");
  const page = useCartPage();
  const { cart, removedProduct } = page;

  return (
    <main id="main" className="flex-1">
      <CartAwning locale={locale} empty={cart.status === "ready" && cart.stores.length === 0} />
      <div className="site-wrap pt-12 pb-8">
        <div className="flex flex-col gap-8">
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {removedProduct && richMessage(t.removedAnnouncement, { product: <bdi>{removedProduct}</bdi> })}
          </div>
          {/* Above every state: what they tell can also have emptied the cart. */}
          <CartMergeNotice />
          <CartNoLongerSold items={page.noLongerSold} />
          <CartContents page={page} locale={locale} featured={featured} />
        </div>
      </div>
    </main>
  );
}
