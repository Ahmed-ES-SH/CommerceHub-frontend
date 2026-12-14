import type { ReactNode } from "react";
import BagShape from "@/app/components/global/BagShape";
import StoreName from "@/app/components/global/StoreName";
import CheckoutDemoNotice from "@/app/components/website/checkout/storeSlug/CheckoutDemoNotice";
import CheckoutOrderItems from "@/app/components/website/checkout/storeSlug/CheckoutOrderItems";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { CheckoutData } from "@/app/helpers/website/getCheckoutData";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type Props = {
  checkout: CheckoutData;
  locale: Locale;
  editCartHref: string;
  /** The coupon, the totals, the problems and the payment action. */
  children?: ReactNode;
  className?: string;
};

/**
 * The shop window of the store: its fascia, its bag and the receipt panel.
 *
 * On the phone the column loses its box, so the pieces inside it fall into
 * the page's grid and can be ordered under the address form. On the desktop
 * the window keeps its shape and the pieces stay in the receipt panel.
 */
export default function CheckoutOrderSummary({
  checkout,
  locale,
  editCartHref,
  children,
  className,
}: Props) {
  const t = useTranslation("checkout");
  const count = formatPlural(t.items, checkout.itemCount, locale);
  const label = formatMessage(t.summaryForStore, { store: isolate(checkout.store.name) });
  const bag = checkout.store.theme.bag;

  return (
    <aside
      aria-label={label}
      style={storeThemeStyle(checkout.store.theme)}
      className={cn("contents lg:flex lg:flex-col", className)}
    >
      <div className="hidden min-h-16 items-center justify-between gap-4 rounded-t-xl bg-store px-5 lg:flex">
        <StoreName store={checkout.store} role="fascia" className="text-store-on" />
        <span className="shrink-0 text-sm font-semibold text-store-on">{count}</span>
      </div>

      <div className="contents lg:flex lg:flex-1 lg:flex-col lg:justify-between lg:gap-5 lg:rounded-b-xl lg:border-x-12 lg:border-store lg:bg-store-tint lg:p-6">
        <div
          className="relative mx-auto hidden origin-top scale-90 lg:block lg:scale-100"
          style={{ width: bag.width, height: bag.height }}
        >
          <BagShape handle={bag.handle} width={bag.width} height={bag.height} />
          <div className="absolute inset-x-2 top-[58%] flex flex-col items-center text-store-on">
            <StoreName store={checkout.store} role="bag" className="max-w-full text-center" />
            <span className="mt-1 text-xs">{count}</span>
          </div>
        </div>

        <div className="contents lg:flex lg:flex-col lg:gap-5 lg:rounded-xl lg:bg-canvas-white lg:p-6">
          <CheckoutOrderItems
            checkout={checkout}
            locale={locale}
            editCartHref={editCartHref}
            compact
            className="order-1 lg:hidden"
          />
          <CheckoutOrderItems
            checkout={checkout}
            locale={locale}
            editCartHref={editCartHref}
            className="max-lg:hidden"
          />
          {children}
        </div>

        <CheckoutDemoNotice className="order-8" />
      </div>

      {/* The kerb under the window, as the cart's store section has one. */}
      <div aria-hidden="true" className="kerb -ms-2.5 -me-2.5 hidden lg:block" />
    </aside>
  );
}
