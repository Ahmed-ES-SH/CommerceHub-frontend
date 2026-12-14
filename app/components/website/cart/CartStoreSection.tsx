import PillLink from "@/app/components/global/PillLink";
import StoreName from "@/app/components/global/StoreName";
import CartBagColumn from "@/app/components/website/cart/CartBagColumn";
import CartItemsPanel from "@/app/components/website/cart/CartItemsPanel";
import CartSummary from "@/app/components/website/cart/CartSummary";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { cn } from "@/app/lib/global/utils";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ResolvedCartStore } from "@/app/helpers/website/resolveCart";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type Props = {
  group: ResolvedCartStore;
  locale: Locale;
  signedOut: boolean;
  onChange: (variantId: string, quantity: number) => void;
  onRemove: (storeSlug: string, variantId: string, productName: string) => void;
};

export default function CartStoreSection({
  group,
  locale,
  signedOut,
  onChange,
  onRemove,
}: Props) {
  const t = useTranslation("cart");
  return (
    <section
      aria-labelledby={`cart-store-${group.storeSlug}`}
      className="flex flex-col"
      style={storeThemeStyle(group.store.theme)}
    >
      <div className="flex min-h-16 items-center justify-between gap-4 rounded-t-xl bg-store px-5 sm:px-6">
        <h2 id={`cart-store-${group.storeSlug}`} tabIndex={-1}>
          <StoreName store={group.store} role="fascia" className="text-store-on" />
        </h2>
        <PillLink
          href={routes.store(locale, group.storeSlug)}
          variant="line"
          className="min-h-11 shrink-0 border-store-on text-store-on hover:bg-store-on hover:text-store"
        >
          {t.visitStore}
        </PillLink>
      </div>
      <div
        className={cn(
          "grid grid-cols-1 items-stretch gap-5 border-x-8 border-store bg-store-tint p-4",
          "sm:border-x-12 sm:p-6 lg:grid-cols-[200px_minmax(0,1fr)_260px]",
        )}
      >
        <CartBagColumn
          store={group.store}
          itemCount={group.itemCount}
          icons={group.lines.map(({ icon }) => icon)}
          locale={locale}
        />
        <CartItemsPanel
          group={group}
          locale={locale}
          onChange={onChange}
          onRemove={onRemove}
        />
        <CartSummary group={group} locale={locale} signedOut={signedOut} />
      </div>
      <div aria-hidden="true" className="kerb -ms-2.5 -me-2.5" />
    </section>
  );
}
