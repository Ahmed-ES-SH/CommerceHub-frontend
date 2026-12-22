import CartCheckoutAction from "@/app/components/website/cart/CartCheckoutAction";
import CartShippingProgress from "@/app/components/website/cart/CartShippingProgress";
import CartSubtotal from "@/app/components/website/cart/CartSubtotal";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperCartStore } from "@/app/lib/global/shopperCart/shopperCartTypes";

export default function CartSummary({
  group,
  locale,
  signedOut,
  primaryCheckout,
}: {
  group: ShopperCartStore;
  locale: Locale;
  signedOut: boolean;
  primaryCheckout: boolean;
}) {
  return (
    <aside className="flex flex-col gap-3 rounded-xl bg-canvas-white p-4 md:col-span-2 lg:sticky lg:top-24 lg:col-span-1">
      <div className="flex items-center justify-between gap-3 lg:contents">
        <CartSubtotal group={group} locale={locale} />
        <CartCheckoutAction
          group={group}
          locale={locale}
          signedOut={signedOut}
          primary={primaryCheckout}
        />
      </div>
      <div className="lg:order-2">
        <CartShippingProgress group={group} locale={locale} />
      </div>
    </aside>
  );
}
