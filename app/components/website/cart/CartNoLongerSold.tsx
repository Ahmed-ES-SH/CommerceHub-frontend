import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CartAdjustment } from "@/app/lib/global/cartTypes";

/** Names the items that left the cart because nobody can buy them any more. */
export default function CartNoLongerSold({ items }: { items: CartAdjustment[] }) {
  const t = useTranslation("cart");
  return (
    // Always there, so that a message is announced when it comes. Without one it takes no space.
    <div
      role="status"
      className="flex flex-col gap-2 rounded-xl bg-canvas-white p-5 text-night-ink empty:sr-only"
    >
      {items.map(({ variantId, productName }) => (
        <p key={variantId}>
          {richMessage(t.noLongerSold, { product: productName ? <bdi>{productName}</bdi> : t.unnamedItem })}
        </p>
      ))}
    </div>
  );
}
