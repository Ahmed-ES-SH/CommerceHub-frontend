import CartLineItem from "@/app/components/website/cart/CartLineItem";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ResolvedCartStore } from "@/app/helpers/website/resolveCart";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  group: ResolvedCartStore;
  locale: Locale;
  onChange: (variantId: string, quantity: number) => void;
  onRemove: (storeSlug: string, variantId: string, productName: string) => void;
};

export default function CartItemsPanel({
  group,
  locale,
  onChange,
  onRemove,
}: Props) {
  const t = useTranslation("cart");
  return (
    <div className="flex min-w-0 flex-col divide-y divide-kerb-line rounded-xl bg-canvas-white p-4 sm:p-6">
      {!group.canSell && (
        <p className="mb-4 rounded-lg bg-canvas-white p-3 text-night-ink" role="status">
          {richMessage(t.storeUnavailable, { store: <bdi>{group.store.name}</bdi> })}
        </p>
      )}
      {group.lines.map((line) => (
        <CartLineItem
          key={line.variantId}
          line={line}
          storeSlug={group.storeSlug}
          locale={locale}
          disabled={!group.canSell}
          onChange={(quantity) => onChange(line.variantId, quantity)}
          onRemove={() => onRemove(group.storeSlug, line.variantId, line.productName)}
        />
      ))}
    </div>
  );
}
