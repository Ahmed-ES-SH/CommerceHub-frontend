import CartStoreSection from "@/app/components/website/cart/CartStoreSection";
import type { ResolvedCartStore } from "@/app/helpers/website/resolveCart";
import type { Locale } from "@/app/lib/global/locales";

export default function CartStoreSections({
  stores,
  locale,
  signedOut,
  onChange,
  onRemove,
}: {
  stores: ResolvedCartStore[];
  locale: Locale;
  signedOut: boolean;
  onChange: (storeSlug: string, variantId: string, quantity: number) => void;
  onRemove: (storeSlug: string, variantId: string, productName: string) => void;
}) {
  const firstCheckoutSlug = stores.find(
    (group) => group.canSell && !group.hasUnavailableItem,
  )?.storeSlug;
  return (
    <div className="flex flex-col gap-8">
      {stores.map((group) => (
        <CartStoreSection
          key={group.storeSlug}
          group={group}
          locale={locale}
          signedOut={signedOut}
          primaryCheckout={group.storeSlug === firstCheckoutSlug}
          onChange={(variantId, quantity) => onChange(group.storeSlug, variantId, quantity)}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}
