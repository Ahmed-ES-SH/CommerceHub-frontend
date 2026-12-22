import PillLink from "@/app/components/global/PillLink";
import StoreName from "@/app/components/global/StoreName";
import CartBagMark from "@/app/components/website/shared/CartBagMark";
import CartItemsPanel from "@/app/components/website/cart/CartItemsPanel";
import CartSummary from "@/app/components/website/cart/CartSummary";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { unitsInBag } from "@/app/helpers/global/unitsInBag";
import { cartStoreHeadingId } from "@/app/helpers/website/cartFocus";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { LoweredQuantities } from "@/app/hooks/website/useLoweredQuantities";
import type { CartItem } from "@/app/lib/global/cartTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { ShopperCartStore } from "@/app/lib/global/shopperCart/shopperCartTypes";

type Props = {
  group: ShopperCartStore;
  lowered: LoweredQuantities;
  locale: Locale;
  signedOut: boolean;
  primaryCheckout: boolean;
  onChange: (item: CartItem, quantity: number) => void;
  onRemove: (item: CartItem) => void;
};

export default function CartStoreSection({
  group,
  lowered,
  locale,
  signedOut,
  primaryCheckout,
  onChange,
  onRemove,
}: Props) {
  const t = useTranslation("cart");
  const headingId = cartStoreHeadingId(group.store.slug);
  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col"
      style={storeThemeStyle(group.store.theme)}
    >
      <div className="flex min-h-14 flex-wrap items-center gap-x-3 gap-y-1 rounded-t-xl bg-store px-5 py-2 text-store-on sm:px-6">
        <h2 id={headingId} tabIndex={-1}>
          <StoreName store={group.store} role="fascia" className="text-store-on" />
        </h2>
        <span className="text-sm opacity-90">{formatPlural(t.items, unitsInBag(group.items), locale)}</span>
        <PillLink
          href={routes.store(locale, group.store.slug)}
          variant="line"
          className="ms-auto min-h-11 shrink-0 border-store-on text-store-on hover:bg-store-on hover:text-store"
        >
          {t.visitStore}
        </PillLink>
      </div>
      <div className="grid grid-cols-1 items-start gap-4 border-x-8 border-store bg-store-tint p-3 sm:border-x-12 sm:p-4 md:grid-cols-[112px_minmax(0,1fr)] lg:grid-cols-[112px_minmax(0,1fr)_280px]">
        <div className="hidden md:block" aria-hidden="true">
          <CartBagMark store={group.store} icons={group.items.map(({ icon }) => icon)} />
        </div>
        <CartItemsPanel
          group={group}
          lowered={lowered}
          locale={locale}
          onChange={onChange}
          onRemove={onRemove}
        />
        <CartSummary
          group={group}
          locale={locale}
          signedOut={signedOut}
          primaryCheckout={primaryCheckout}
        />
      </div>
      <div aria-hidden="true" className="kerb -ms-2.5 -me-2.5" />
    </section>
  );
}
