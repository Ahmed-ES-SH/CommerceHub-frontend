import type { ReactNode } from "react";
import Link from "next/link";
import StoreName from "@/app/components/global/StoreName";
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
  /** The totals are still the ones from before the shopper's last change. */
  updating: boolean;
  editCartHref: string;
  /** The coupon, the totals, the problems and the payment action. */
  children?: ReactNode;
  className?: string;
};

/**
 * The shop window of the store: its fascia and the receipt panel.
 *
 * On the phone the column loses its box, so the pieces inside it fall into
 * the page's grid and can be ordered under the address form. On the desktop
 * the window keeps its shape, stays in view, and the pieces stay in the
 * receipt panel.
 */
export default function CheckoutOrderSummary({
  checkout,
  locale,
  updating,
  editCartHref,
  children,
  className,
}: Props) {
  const t = useTranslation("checkout");
  const count = formatPlural(t.items, checkout.itemCount, locale);
  const label = formatMessage(t.summaryForStore, { store: isolate(checkout.store.name) });

  return (
    <aside
      aria-label={label}
      style={storeThemeStyle(checkout.store.theme)}
      className={cn("contents lg:sticky lg:top-24 lg:flex lg:flex-col lg:self-start", className)}
    >
      <div className="hidden min-h-14 items-center justify-between gap-4 rounded-t-xl bg-store px-5 lg:flex">
        <StoreName store={checkout.store} role="fascia" className="text-store-on" />
        <div className="flex shrink-0 items-center gap-4 text-sm font-semibold text-store-on">
          <span>{count}</span>
          <Link
            href={editCartHref}
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            {t.editCart}
          </Link>
        </div>
      </div>

      <div className="contents lg:block lg:rounded-b-xl lg:border-x-12 lg:border-store lg:bg-store-tint lg:p-4">
        <div className="contents lg:flex lg:flex-col lg:gap-4 lg:rounded-xl lg:bg-canvas-white lg:p-5">
          <CheckoutOrderItems
            checkout={checkout}
            locale={locale}
            compactEditHref={editCartHref}
            updating={updating}
            className="order-1 lg:hidden"
          />
          <CheckoutOrderItems
            checkout={checkout}
            locale={locale}
            updating={updating}
            className="max-lg:hidden"
          />
          {children}
        </div>
      </div>

      {/* The kerb under the window, as the cart's store section has one. */}
      <div aria-hidden="true" className="kerb -ms-2.5 -me-2.5 hidden lg:block" />
    </aside>
  );
}
