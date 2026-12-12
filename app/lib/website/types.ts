import type { StoreFaceId } from "@/app/lib/global/storeFaces";
import type { ProductIconName } from "@/app/lib/website/productIcons";

/*
  Public catalog types for the website. They follow the response schemas in
  docs/APIs/api_v1.json (StoreCardResource, ProductCardResource,
  ProductPageResource, CategoryTreeResource, /variants/availability) with
  three differences the frontend needs and the API should grow into:
  - ids and cents are typed as string ids and number cents,
  - every store carries its `theme` (DESIGN.md, Store colors; schema v6
    `stores.theme` jsonb) so store pieces can render in its own colors,
  - every product carries an `icon`: home and search show line icons, not
    photos (DESIGN.md, Product card).
*/

export type BagHandle = "tote" | "rope" | "twist" | "box";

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

/** StoreCardResource plus theme, counts and the storefront hero photo. */
export type StoreCard = {
  id: string;
  slug: string;
  name: string;
  description: string;
  logo: { urls: string } | null;
  initials: string;
  theme: StoreTheme;
  product_count: number;
  hero_image: ImageResource;
};

/** The slice of a store that product cards, tags and bags need. */
export type StoreRef = Pick<StoreCard, "slug" | "name" | "theme">;

export type CategoryRef = { id: string; slug: string; name: string };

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

/** ProductCardResource plus icon, store theme and the default variant. */
export type ProductCard = {
  id: string;
  slug: string;
  name: string;
  price_from_cents: number;
  compare_at_from_cents: number | null;
  image: ImageResource | null;
  icon: ProductIconName;
  store: StoreRef;
  /** The first purchasable variant, so a card can "Add" in one tap. */
  default_variant_id: string | null;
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
  store: StoreRef;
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

/** /home: the featured products and the six stores on the street. */
export type HomeData = {
  featured: ProductCard[];
  stores: StoreCard[];
  /** Per store slug: products to show in its window, featured first. */
  windows: Record<string, ProductCard[]>;
  /** The store whose window is open when the street loads. */
  street_open: string;
};

/*
  Store landing page sections (spec 5.2, Landing page builder). The API
  stores an ordered array of `{ id, type, props }`; the storefront checks
  each section's props against its type before rendering it, and skips a
  section whose type it does not know or whose props do not pass.
  Every value is plain text written by the vendor, never HTML.
*/
export type StoreSectionType = "hero" | "featured_products" | "product_grid" | "text" | "newsletter";

/** A section as the API sends it: the props are unchecked until parsed. */
export type StoreSectionInput = { id: string; type: string; props: unknown };

/** The store's hero_image with the store's own headline and subtext. */
export type HeroSectionProps = { headline: string; subtext: string };

/** Products the vendor picked, in the vendor's order. */
export type FeaturedSectionProps = { heading: string; lede: string | null; product_slugs: string[] };

/** Every product of the store, optionally with a category filter. */
export type ProductGridSectionProps = { heading: string; lede: string | null; show_filter: boolean };

/** About or other running text: a heading and plain-text paragraphs. */
export type TextSectionProps = { heading: string; paragraphs: string[] };

/** Newsletter signup (spec 5.4). Display text only; data handling is fixed. */
export type NewsletterSectionProps = { heading: string; body: string; button_label: string };
