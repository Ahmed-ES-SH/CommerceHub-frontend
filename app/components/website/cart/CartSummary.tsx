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
}: {
  group: ResolvedCartStore;
  locale: Locale;
  signedOut: boolean;
}) {
  const t = useTranslation("cart");
  return (
    <aside className="flex flex-col justify-between gap-5 rounded-xl bg-canvas-white p-5 sm:p-6">
      <CartSubtotal subtotal={group.subtotal} label={t.subtotal} taxNote={t.exclTaxShipping} />
      <CartShippingProgress group={group} />
      <CartCheckoutAction group={group} locale={locale} signedOut={signedOut} />
    </aside>
  );
}
