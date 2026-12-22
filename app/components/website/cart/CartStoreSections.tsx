import CartStoreSection from "@/app/components/website/cart/CartStoreSection";
import { hasSoldOutItem } from "@/app/helpers/website/hasSoldOutItem";
import type { LoweredQuantities } from "@/app/hooks/website/useLoweredQuantities";
import type { CartItem, CartStore } from "@/app/lib/global/cartTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperCartStore } from "@/app/lib/global/shopperCart/shopperCartTypes";

export default function CartStoreSections({
  stores,
  lowered,
  locale,
  signedOut,
  onChange,
  onRemove,
}: {
  stores: ShopperCartStore[];
  lowered: LoweredQuantities;
  locale: Locale;
  signedOut: boolean;
  onChange: (group: CartStore, item: CartItem, quantity: number) => void;
  onRemove: (group: CartStore, item: CartItem) => void;
}) {
  const firstToCheckOut = stores.find((group) => group.canSell && !hasSoldOutItem(group));
  return (
    <div className="flex flex-col gap-8">
      {stores.map((group) => (
        <CartStoreSection
          key={group.store.slug}
          group={group}
          lowered={lowered}
          locale={locale}
          signedOut={signedOut}
          primaryCheckout={group === firstToCheckOut}
          onChange={(item, quantity) => onChange(group, item, quantity)}
          onRemove={(item) => onRemove(group, item)}
        />
      ))}
    </div>
  );
}
