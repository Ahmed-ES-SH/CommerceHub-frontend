import { isHexColor } from "@/app/helpers/global/colorMath";
import { storeColors } from "@/app/helpers/global/storeColors";
import {
  sampleProductIcon,
  sampleStoreCategory,
  sampleStoreHeroImage,
  sampleStoreStatus,
} from "@/app/helpers/website/catalogFallback";
import type {
  BagHandle,
  CategoryRef,
  ImageResource,
  ProductCard,
  ProductPage,
  ProductStoreRef,
  ProductVariant,
  StoreCard,
  StoreTheme,
  VariantAttribute,
  VariantAvailability,
} from "@/app/lib/global/catalogTypes";
import { isStoreFaceId } from "@/app/lib/global/storeFaces";
import type {
  ApiCardImage,
  ApiProductCard,
  ApiProductImage,
  ApiProductPage,
  ApiStoreCard,
  ApiTheme,
  ApiVariant,
  ApiVariantAvailability,
} from "@/app/lib/website/catalogSchemas";

/*
  How the catalogue API's shapes map onto catalogTypes.ts. Ids are integers in
  Laravel and strings here. An image sends one URL per size; the frontend
  takes one: 400px on product cards and in the cart, 800px on product pages
  and 512px for store logos.
*/

const CARD_IMAGE_SIZE = "400";
const PAGE_IMAGE_SIZE = "800";
const LOGO_SIZE = "512";

/*
  The product page carries no stock. useProductPurchase reads stock from
  /bff/variants/availability, not from the variant, so this marks "unknown"
  without claiming stock: a negative number is not a quantity, and
  `available > 0` stays false until the stock answer arrives.
*/
export const UNKNOWN_AVAILABILITY = -1;

const NEUTRAL_COLORS = {
  primary_color: "#1b1a3a",
  on_color: "#ffffff",
  text_color: "#1b1a3a",
  tint_color: "#eef0f5",
};

const NEUTRAL_THEME: StoreTheme = {
  ...NEUTRAL_COLORS,
  face: "courier-prime",
  bag: { handle: "tote", width: 160, height: 190 },
};

const BAG_HANDLES: readonly BagHandle[] = ["tote", "rope", "twist", "box"];

function isBagHandle(value: string | undefined): value is BagHandle {
  return value !== undefined && (BAG_HANDLES as readonly string[]).includes(value);
}

function pickUrl(urls: Record<string, string>, size: string): string {
  return urls[size] ?? Object.values(urls)[0] ?? "";
}

/** The size for a small picture of a product; empty when the image has no URL. */
export function cardImageUrl(urls: Record<string, string>): string {
  return pickUrl(urls, CARD_IMAGE_SIZE);
}

function hexColor(value: string | undefined): string | undefined {
  return value !== undefined && isHexColor(value) ? value : undefined;
}

/*
  A real store saves only its color, and the other three follow from it. The
  sample stores save all four, which are shown as they are.
*/
function mapColors(theme: ApiTheme) {
  const primary = hexColor(theme.primary_color);
  if (!primary) return NEUTRAL_COLORS;
  const on = hexColor(theme.on_color);
  const text = hexColor(theme.text_color);
  const tint = hexColor(theme.tint_color);
  if (on && text && tint) {
    return { primary_color: primary, on_color: on, text_color: text, tint_color: tint };
  }
  // The derived color is darkened where no text could be read on the saved one.
  const derived = storeColors(primary);
  return {
    primary_color: derived.primary_color,
    on_color: on ?? derived.on_color,
    text_color: text ?? derived.text_color,
    tint_color: tint ?? derived.tint_color,
  };
}

export function mapTheme(theme: ApiTheme): StoreTheme {
  const handle = theme.bag?.handle;
  const face = theme.font ?? theme.face;
  return {
    ...mapColors(theme),
    face: isStoreFaceId(face) ? face : NEUTRAL_THEME.face,
    bag: {
      handle: isBagHandle(handle) ? handle : NEUTRAL_THEME.bag.handle,
      width: theme.bag?.width ?? NEUTRAL_THEME.bag.width,
      height: theme.bag?.height ?? NEUTRAL_THEME.bag.height,
    },
  };
}

/** A store's logo at the size pages show it, or null when it has none. */
export function storeLogoUrl(logo: ApiStoreCard["logo"]): string | null {
  return (logo && pickUrl(logo.urls, LOGO_SIZE)) || null;
}

function mapLogo(logo: ApiStoreCard["logo"]): { urls: string } | null {
  const url = storeLogoUrl(logo);
  return url ? { urls: url } : null;
}

function mapCategory(category: NonNullable<ApiProductPage["category"]>): CategoryRef {
  return {
    id: String(category.id),
    slug: category.slug,
    name: category.name,
    name_ar: category.name_ar,
  };
}

function mapCardImage(image: ApiCardImage, productId: number, productName: string): ImageResource {
  return {
    id: `${productId}-image`,
    url: cardImageUrl(image.urls),
    alt_text: image.alt_text ?? productName,
    width: image.width,
    height: image.height,
    sort_order: 0,
  };
}

export function mapProductImage(image: ApiProductImage, productName: string): ImageResource {
  return {
    id: String(image.id),
    url: pickUrl(image.urls, PAGE_IMAGE_SIZE),
    alt_text: image.alt_text ?? productName,
    width: image.width,
    height: image.height,
    sort_order: image.sort_order,
  };
}

/** A variant's options as the pages list them, and the title that names it. */
export function mapAttributes(record: Record<string, string | number>, productName: string) {
  const attributes: VariantAttribute[] = Object.entries(record).map(
    ([name, value]) => ({ name, value: String(value) }),
  );
  const title = attributes.length ? attributes.map(({ value }) => value).join(" / ") : productName;
  return { title, attributes };
}

function mapVariant(variant: ApiVariant, productName: string): ProductVariant {
  return {
    id: String(variant.id),
    sku: variant.sku,
    ...mapAttributes(variant.attributes, productName),
    price_cents: variant.price_cents,
    compare_at_price_cents: variant.compare_at_price_cents,
    available: UNKNOWN_AVAILABILITY,
    position: variant.position,
  };
}

export function toStoreCard(record: ApiStoreCard): StoreCard {
  return {
    id: String(record.id),
    slug: record.slug,
    name: record.name,
    status: sampleStoreStatus(record.slug),
    description: record.description ?? "",
    logo: mapLogo(record.logo),
    initials: record.initials,
    theme: mapTheme(record.theme),
    category: sampleStoreCategory(record.slug),
    product_count: record.product_count ?? 0,
    hero_image: sampleStoreHeroImage(record.slug, record.name),
  };
}

export function toProductCard(record: ApiProductCard): ProductCard {
  return {
    id: String(record.id),
    slug: record.slug,
    name: record.name,
    price_from_cents: record.price_from_cents ?? 0,
    compare_at_from_cents: record.compare_at_from_cents,
    image: record.image ? mapCardImage(record.image, record.id, record.name) : null,
    icon: sampleProductIcon(record.slug),
    store: {
      slug: record.store.slug,
      name: record.store.name,
      theme: mapTheme(record.store.theme),
      category: sampleStoreCategory(record.store.slug),
    },
    default_variant_id:
      record.default_variant_id === null ? null : String(record.default_variant_id),
    has_options: record.has_options,
  };
}

function mapProductPageStore(record: ApiStoreCard): ProductStoreRef & { description: string } {
  return {
    slug: record.slug,
    name: record.name,
    theme: mapTheme(record.theme),
    category: sampleStoreCategory(record.slug),
    description: record.description ?? "",
  };
}

export function toProductPage(record: ApiProductPage): ProductPage {
  return {
    id: String(record.id),
    slug: record.slug,
    name: record.name,
    description: record.description ?? "",
    category: record.category ? mapCategory(record.category) : null,
    images: record.images.map((image) => mapProductImage(image, record.name)),
    variants: record.variants.map((variant) => mapVariant(variant, record.name)),
    icon: sampleProductIcon(record.slug),
    store: mapProductPageStore(record.store),
  };
}

export function toVariantAvailability(record: ApiVariantAvailability): VariantAvailability {
  return {
    variant_id: String(record.variant_id),
    available: record.available,
    purchasable: record.purchasable,
  };
}
