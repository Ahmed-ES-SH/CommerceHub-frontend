import CartLineItem from "@/app/components/website/cart/CartLineItem";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { LoweredQuantities } from "@/app/hooks/website/useLoweredQuantities";
import type { CartItem, CartStore } from "@/app/lib/global/cartTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  group: CartStore;
  lowered: LoweredQuantities;
  locale: Locale;
  onChange: (item: CartItem, quantity: number) => void;
  onRemove: (item: CartItem) => void;
};

export default function CartItemsPanel({
  group,
  lowered,
  locale,
  onChange,
  onRemove,
}: Props) {
  const t = useTranslation("cart");
  return (
    <div className="flex min-w-0 flex-col self-start rounded-xl bg-canvas-white px-4">
      {!group.canSell && (
        <p className="my-4 rounded-lg bg-store-tint p-3 text-night-ink" role="status">
          {richMessage(t.storeUnavailable, { store: <bdi>{group.store.name}</bdi> })}
        </p>
      )}
      <div className="divide-y divide-kerb-line">
        {group.items.map((item) => (
          <CartLineItem
            key={item.variantId}
            item={item}
            lowered={lowered[item.variantId]}
            storeName={group.store.name}
            locale={locale}
            disabled={!group.canSell}
            onChange={(quantity) => onChange(item, quantity)}
            onRemove={() => onRemove(item)}
          />
        ))}
      </div>
    </div>
  );
}
