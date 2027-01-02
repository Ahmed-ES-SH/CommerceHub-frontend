import type { StoreFaceId } from "@/app/lib/global/storeFaces";
import type { ProductIconName } from "@/app/lib/global/productIcons";

/*
  Public catalog types for the website. They follow the response schemas in
  docs/APIs/api_v1.json (StoreCardResource, ProductCardResource,
  ProductPageResource, CategoryTreeResource, /variants/availability) with
  four differences the frontend needs and the API should grow into:
  - ids and cents are typed as string ids and number cents,
  - every store carries its `theme` (DESIGN.md, Store colors; schema v6
    `stores.theme` jsonb) so store pieces can render in its own colors,
  - every store carries its main `category`, shown as a line icon on its tag,
  - every product carries an `icon`, drawn where a product has no photo.
*/

export type BagHandle = "tote" | "rope" | "twist" | "box";

/** data-model.md, Store.status: waiting for review, active, rejected, suspended. */
export type StoreStatus = "pending" | "active" | "rejected" | "suspended";

/** DESIGN.md, Store colors: `c`, `on`, `tx`, `tint`, plus face and bag. */
export type StoreTheme = {
  /** `c`: fascia, frame, shutter, tag fill, bag body. */
  primary_color: string;
  /** `on`: text on `c` (white or Night Ink, 4.5:1). */
  on_color: string;
  /** `tx`: the store color as text and line art on light grounds. */
  text_color: string;
  /** `tint`: window glass and product wells. */
  tint_color: string;
  face: StoreFaceId;
  bag: { handle: BagHandle; width: number; height: number };
};

export type ImageResource = {
  id: string;
  /** Full URL; https://images.unsplash.com is allowed in next.config.ts. */
  url: string;
  alt_text: string;
  width: number;
  height: number;
  sort_order: number;
};

/** A store's hero photo. */
export type StoreHeroImage = ImageResource & {
  /** Not the store's own picture: the API keeps none yet, so a sample one fills the place. */
  is_stand_in?: boolean;
};

/** StoreCardResource plus theme, counts and the storefront hero photo. */
export type StoreCard = {
  id: string;
  slug: string;
  name: string;
  /** Only an active store may sell and only an active store is listed. */
  status: StoreStatus;
  description: string;
  logo: { urls: string } | null;
  initials: string;
  theme: StoreTheme;
  /** The top-level category the store mainly sells in. */
  category: CategoryRef;
  product_count: number;
  hero_image: StoreHeroImage;
};

/** The slice of a store that product cards, tags and bags need. */
export type StoreRef = Pick<StoreCard, "slug" | "name" | "theme">;

/** The store on a product card: its tag also shows the store's category. */
export type ProductStoreRef = StoreRef & Pick<StoreCard, "category">;

export type CategoryRef = {
  id: string;
  slug: string;
  name: string;
  /** Sent by the API; sample categories use the translations. */
  name_ar?: string;
};

/** CategoryTreeResource. */
export type CategoryTree = CategoryRef & { children: CategoryRef[] };

export type VariantAttribute = { name: string; value: string };

export type ProductVariant = {
  id: string;
  sku: string;
  /** Shown in pickers and the cart, e.g. "M" or "250 g". */
  title: string;
  attributes: VariantAttribute[];
  price_cents: number;
  compare_at_price_cents: number | null;
  /** Units that can still be sold (on hand minus reserved). */
  available: number;
  position: number;
};

/** ProductCardResource plus icon, store theme and category, and the default variant. */
export type ProductCard = {
  id: string;
  slug: string;
  name: string;
  price_from_cents: number;
  compare_at_from_cents: number | null;
  image: ImageResource | null;
  icon: ProductIconName;
  store: ProductStoreRef;
  /** The first purchasable variant, so a card can "Add" in one tap. */
  default_variant_id: string | null;
  /** True when the shopper has to choose between variants before adding. */
  has_options: boolean;
};

/** ProductPageResource. */
export type ProductPage = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: CategoryRef | null;
  images: ImageResource[];
  variants: ProductVariant[];
  icon: ProductIconName;
  store: ProductStoreRef & Pick<StoreCard, "description">;
};

/**
 * A suspended store (data-model.md, Store.status). The API answers
 * 404 STORE_UNAVAILABLE and sends only the store's name and web address
 * (contracts/ui-data.md). A store that waits for review or was rejected is
 * not this: it answers 404 like an address that doesn't exist.
 */
export type UnavailableStore = {
  unavailable: true;
  store: { slug: string; name: string };
};

/** /stores/{slug}: the store and its published landing page. */
export type Storefront = {
  store: StoreCard;
  page: { sections: unknown[]; published_at: string | null };
};

/** /variants/availability item. */
export type VariantAvailability = {
  variant_id: string;
  available: number;
  purchasable: boolean;
};

/** Laravel-style pagination wrapper used by list endpoints. */
export type Paginated<T> = {
  data: T[];
  meta: { current_page: number; last_page: number; per_page: number; total: number };
};

/** GET /stores: `total` counts the filtered list, `all_total` every open store. */
export type StoreList = Paginated<StoreCard> & { meta: { all_total: number } };

/** /home: the featured products and the six stores on the street. */
export type HomeData = {
  featured: ProductCard[];
  stores: StoreCard[];
  /** Per store slug: products to show in its window, featured first. */
  windows: Record<string, ProductCard[]>;
  /** The store whose window is open when the street loads. */
  street_open: string;
  /** The API gave no answer: the lists are empty because nothing is known. */
  failed: boolean;
};

