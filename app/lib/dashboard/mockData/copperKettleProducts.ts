import { categories } from "@/app/lib/global/mockData/categories";
import type { MockProduct } from "@/app/lib/global/mockData/define";
import { productGallery } from "@/app/lib/global/mockData/images";
import { copperKettleProducts as catalogProducts } from "@/app/lib/global/mockData/products/copperKettle";
import { copperKettleOrders } from "@/app/lib/dashboard/mockData/copperKettleOrders";
import type {
  VendorFeaturedStatus,
  VendorProduct,
  VendorProductVariant,
} from "@/app/lib/dashboard/vendorTypes";
import type { CategoryRef } from "@/app/lib/global/catalogTypes";

/*
  Copper Kettle's shelf: the products of the public catalogue plus the two the
  demo invented (build notes 5, Sample data). The stock rules come from the
  catalogue and from the orders that wait for payment.
*/

/** Where each product stands on the home page (build notes 5, Home page column). */
const featuredStatus: Record<string, VendorFeaturedStatus> = {
  "speckled-stoneware-mug": "approved",
  "dinner-plates-set-of-4": "approved",
  "bud-vase": "nominated",
  "wide-serving-bowl": "rejected",
};

function categoryBySlug(slug: string): CategoryRef | null {
  const child = categories.flatMap((parent) => parent.children).find((item) => item.slug === slug);
  return child ?? null;
}

/** Units held for orders that wait for payment (build notes 5, Adjust stock). */
function reservedByVariant(): Map<string, number> {
  const reserved = new Map<string, number>();
  for (const order of copperKettleOrders) {
    if (order.status !== "pending_payment") continue;
    for (const item of order.items) {
      reserved.set(item.variant_id, (reserved.get(item.variant_id) ?? 0) + item.qty);
    }
  }
  return reserved;
}

function toVariants(
  product: MockProduct,
  reserved: Map<string, number>,
  status: VendorProductVariant["status"],
): VendorProductVariant[] {
  return product.variants.map((variant) => {
    const held = reserved.get(variant.id) ?? 0;
    return {
      id: variant.id,
      sku: variant.sku,
      title: variant.title,
      attributes: variant.attributes,
      price_cents: variant.price_cents,
      compare_at_price_cents: variant.compare_at_price_cents,
      on_hand: variant.available + held,
      reserved: held,
      available: variant.available,
      status,
      position: variant.position,
    };
  });
}

function toVendorProduct(
  product: MockProduct,
  reserved: Map<string, number>,
): VendorProduct {
  const variants = toVariants(product, reserved, "active");
  const prices = variants.map((variant) => variant.price_cents);
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    category: product.category,
    status: "active",
    featured_status: featuredStatus[product.slug] ?? "none",
    images: product.images,
    icon: product.icon,
    variants,
    price_from_cents: Math.min(...prices),
    price_to_cents: Math.max(...prices),
  };
}

/**
  The two products the demo invented (build notes 5): a draft with three
  options and a price range, and an archived one.
*/
function inventedProducts(): VendorProduct[] {
  // A draft has no stock yet, so nothing of it can be sold.
  const planterSizes: [string, number][] = [
    ["Small", 2800],
    ["Medium", 3800],
    ["Large", 5200],
  ];
  const planterVariants: VendorProductVariant[] = planterSizes.map(
    ([title, price], position) => ({
      id: `315-${position + 1}`,
      sku: `CPK-315-${position + 1}`,
      title,
      attributes: [{ name: "Size", value: title }],
      price_cents: price,
      compare_at_price_cents: null,
      on_hand: 0,
      reserved: 0,
      available: 0,
      status: "active",
      position,
    }),
  );

  const planter: VendorProduct = {
    id: "315",
    slug: "stacking-planter",
    name: "Stacking planter",
    description: "A tall planter for a young tree, in three sizes.",
    category: categoryBySlug("home-decor"),
    status: "draft",
    featured_status: "none",
    images: productGallery("stacking-planter", "Stacking planter", "p315", 3),
    icon: "plant",
    variants: planterVariants,
    price_from_cents: 2800,
    price_to_cents: 5200,
  };

  const bowl: VendorProduct = {
    id: "316",
    slug: "footed-fruit-bowl",
    name: "Footed fruit bowl",
    description: "A shallow bowl on a tall foot, for fruit on the table.",
    category: categoryBySlug("bowls-and-plates"),
    status: "archived",
    featured_status: "none",
    images: productGallery("footed-fruit-bowl", "Footed fruit bowl", "p316", 2),
    icon: "bowl",
    variants: [
      {
        id: "316-1",
        sku: "CPK-316-1",
        title: "One size",
        attributes: [],
        price_cents: 5800,
        compare_at_price_cents: null,
        on_hand: 4,
        reserved: 0,
        available: 4,
        status: "archived",
        position: 0,
      },
    ],
    price_from_cents: 5800,
    price_to_cents: 5800,
  };

  return [planter, bowl];
}

/** The store's shelf: the catalogue's products, then the draft and the archived one. */
export function copperKettleProducts(): VendorProduct[] {
  const reserved = reservedByVariant();
  return [
    ...catalogProducts.map((product) => toVendorProduct(product, reserved)),
    ...inventedProducts(),
  ];
}
