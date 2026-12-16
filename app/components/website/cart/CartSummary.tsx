import CartCheckoutAction from "@/app/components/website/cart/CartCheckoutAction";
import CartShippingProgress from "@/app/components/website/cart/CartShippingProgress";
import CartSubtotal from "@/app/components/website/cart/CartSubtotal";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ResolvedCartStore } from "@/app/helpers/website/resolveCart";
import type { Locale } from "@/app/lib/global/locales";

export default function CartSummary({
  group,
  locale,
  signedOut,
  primaryCheckout,
}: {
  group: ResolvedCartStore;
  locale: Locale;
  signedOut: boolean;
  primaryCheckout: boolean;
}) {
  const t = useTranslation("cart");
  return (
    <aside className="flex flex-col gap-3 rounded-xl bg-canvas-white p-4 md:col-span-2 lg:sticky lg:top-24 lg:col-span-1">
      <div className="flex items-center justify-between gap-3 lg:contents">
        <CartSubtotal subtotal={group.subtotal} label={t.subtotal} taxNote={t.exclTaxShipping} />
        <CartCheckoutAction
          group={group}
          locale={locale}
          signedOut={signedOut}
          primary={primaryCheckout}
        />
      </div>
      <div className="lg:order-2">
        <CartShippingProgress group={group} />
      </div>
    </aside>
  );
}
