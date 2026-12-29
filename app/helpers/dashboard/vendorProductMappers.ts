import "server-only";
import { lowStockOptions, toStockOption } from "@/app/helpers/dashboard/vendorStock";
import { sampleProductIcon } from "@/app/helpers/website/catalogFallback";
import { cardImageUrl, mapAttributes, mapProductImage } from "@/app/helpers/website/catalogMappers";
import type {
  ApiStockMovement,
  ApiVendorProduct,
  ApiVendorProductSummary,
  ApiVendorVariant,
} from "@/app/lib/dashboard/vendorProductSchemas";
import type {
  VendorProduct,
  VendorProductSummary,
  VendorProductVariant,
  VendorStockMovement,
} from "@/app/lib/dashboard/vendorTypes";
import type { ApiProductImage } from "@/app/lib/website/catalogSchemas";
import type { CategoryRef, CategoryTree, ImageResource } from "@/app/lib/global/catalogTypes";

/*
  Laravel's product shapes onto vendorTypes.ts. Ids are integers there and
  strings here. The API names a product's category by its id only, so the
  platform's category tree gives the rest.
*/

/** Null for a category the tree doesn't hold, such as one an admin has hidden. */
function categoryOf(categoryId: number, tree: CategoryTree[]): CategoryRef | null {
  const id = String(categoryId);
  return tree.flatMap((main) => main.children).find((child) => child.id === id) ?? null;
}

/** What a row of the list and a whole product share. */
function productBasics(record: ApiVendorProduct | ApiVendorProductSummary, tree: CategoryTree[]) {
  return {
    id: String(record.id),
    slug: record.slug,
    name: record.name,
    description: record.description ?? "",
    category: categoryOf(record.category_id, tree),
    status: record.status,
    featured_status: record.featured_status,
    // The API sends no icon; the public pages pick it the same way.
    icon: sampleProductIcon(record.slug),
  };
}

/** The photo of a product's row, at the size a list shows it. */
export function toRowImage(image: ApiProductImage, productName: string): ImageResource {
  return { ...mapProductImage(image, productName), url: cardImageUrl(image.urls) };
}

export function toVendorProductSummary(
  record: ApiVendorProductSummary,
  tree: CategoryTree[],
): VendorProductSummary {
  const options = record.stock_rows.map((row) => toStockOption(row, record.name));
  const { image } = record;
  return {
    ...productBasics(record, tree),
    price_from_cents: record.price_from_cents,
    price_to_cents: record.price_to_cents,
    compare_at_from_cents: record.compare_at_from_cents,
    on_hand: record.on_hand,
    reserved: record.reserved,
    available: record.available,
    variants_count: record.variants_count,
    image: image && toRowImage(image, record.name),
    low_stock: record.low_stock,
    sold_out: record.sold_out,
    options,
    low_options: lowStockOptions(record.status, options),
  };
}

function toVendorVariant(record: ApiVendorVariant, productName: string): VendorProductVariant {
  return {
    id: String(record.id),
    sku: record.sku,
    ...mapAttributes(record.attributes, productName),
    price_cents: record.price_cents,
    compare_at_price_cents: record.compare_at_price_cents,
    on_hand: record.on_hand,
    reserved: record.reserved,
    available: record.available,
    status: record.status,
    position: record.position,
  };
}

export function toVendorProduct(record: ApiVendorProduct, tree: CategoryTree[]): VendorProduct {
  const variants = record.variants.map((variant) => toVendorVariant(variant, record.name));
  const prices = variants
    .filter((variant) => variant.status === "active")
    .map((variant) => variant.price_cents);
  return {
    ...productBasics(record, tree),
    images: record.images.map((image) => mapProductImage(image, record.name)),
    variants,
    price_from_cents: prices.length ? Math.min(...prices) : null,
    price_to_cents: prices.length ? Math.max(...prices) : null,
  };
}

export function toStockMovement(record: ApiStockMovement): VendorStockMovement {
  return {
    id: String(record.id),
    variant_id: String(record.variant_id),
    type: record.type,
    on_hand_delta: record.on_hand_delta,
    on_hand_after: record.on_hand_after,
    note: record.note,
    created_at: record.created_at,
  };
}
