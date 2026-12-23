import { sampleProductIcon } from "@/app/helpers/website/catalogFallback";
import { cardImageUrl, mapTheme } from "@/app/helpers/website/catalogMappers";
import type { Cart, CartAdjustment, CartItem, CartStore } from "@/app/lib/global/cartTypes";
import type {
  ApiCart,
  ApiCartAdjustment,
  ApiCartItem,
  ApiCartStore,
} from "@/app/lib/website/cartSchemas";

/* How Laravel's cart maps onto cartTypes.ts. */

export function mapItemImage(image: ApiCartItem["image"], productName: string): CartItem["image"] {
  if (!image) return null;
  const url = cardImageUrl(image.urls);
  return url ? { url, alt_text: productName } : null;
}

export function mapCartItem(item: ApiCartItem): CartItem {
  return {
    variantId: String(item.variant_id),
    productSlug: item.product_slug,
    productName: item.product_name,
    variantTitle: item.variant_label,
    image: mapItemImage(item.image, item.product_name),
    icon: sampleProductIcon(item.product_slug),
    quantity: item.quantity,
    unitPriceCents: item.unit_price_cents,
    compareAtPriceCents: item.compare_at_price_cents,
    available: item.available,
  };
}

function mapStore({ store, items, subtotal_cents }: ApiCartStore): CartStore {
  return {
    store: { slug: store.slug, name: store.name, theme: mapTheme(store.theme) },
    canSell: store.can_sell,
    items: items.map(mapCartItem),
    subtotalCents: subtotal_cents,
  };
}

function mapAdjustment(adjustment: ApiCartAdjustment): CartAdjustment {
  return {
    variantId: String(adjustment.variant_id),
    productName: adjustment.product_name,
    type: adjustment.type,
    from: adjustment.from,
    to: adjustment.to,
  };
}

export function toCart(record: ApiCart): Cart {
  return {
    stores: record.stores.map(mapStore),
    adjustments: record.adjustments.map(mapAdjustment),
    itemCount: record.item_count,
  };
}
