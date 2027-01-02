import * as z from "zod/mini";

/*
  The shapes the catalogue API sends (contracts/public.md, Catalog and
  storefront). Ids are integers here; catalogMappers.ts turns them into the
  frontend's string ids and single-image shapes.
*/

export const urlsSchema = z.record(z.string(), z.string());

/*
  A theme only decorates a store, so a value of the wrong type is dropped
  instead of failing the whole answer. So is a whole theme that isn't an
  object: PHP writes an empty one as [].
*/
const themeText = z.catch(z.optional(z.string()), undefined);
const themeNumber = z.catch(z.optional(z.number()), undefined);

export const themeSchema = z.catch(
  z.object({
    primary_color: themeText,
    on_color: themeText,
    text_color: themeText,
    tint_color: themeText,
    /** The typeface, as real stores save it; the sample stores say `face`. */
    font: themeText,
    face: themeText,
    bag: z.catch(
      z.optional(z.object({ handle: themeText, width: themeNumber, height: themeNumber })),
      undefined,
    ),
  }),
  {},
);

export const cardImageSchema = z.object({
  urls: urlsSchema,
  width: z.number(),
  height: z.number(),
  alt_text: z.nullable(z.string()),
});

export const apiStoreCardSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  description: z.nullable(z.string()),
  logo: z.nullable(z.object({ urls: urlsSchema })),
  initials: z.string(),
  theme: themeSchema,
  product_count: z.optional(z.number()),
});

export const categorySchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  name_ar: z.string(),
});

export const apiProductImageSchema = z.object({
  id: z.number(),
  urls: urlsSchema,
  width: z.number(),
  height: z.number(),
  alt_text: z.nullable(z.string()),
  sort_order: z.number(),
});

const variantSchema = z.object({
  id: z.number(),
  sku: z.string(),
  attributes: z.record(z.string(), z.union([z.string(), z.number()])),
  price_cents: z.number(),
  compare_at_price_cents: z.nullable(z.number()),
  position: z.number(),
});

export const apiProductCardSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  price_from_cents: z.nullable(z.number()),
  compare_at_from_cents: z.nullable(z.number()),
  image: z.nullable(cardImageSchema),
  store: z.object({
    slug: z.string(),
    name: z.string(),
    theme: themeSchema,
  }),
  default_variant_id: z.nullable(z.number()),
  has_options: z.boolean(),
});

export const apiProductPageSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  description: z.nullable(z.string()),
  category: z.nullable(categorySchema),
  images: z.array(apiProductImageSchema),
  variants: z.array(variantSchema),
  store: apiStoreCardSchema,
});

export const apiProductPageAnswerSchema = z.object({
  data: apiProductPageSchema,
});

export const apiStorefrontSchema = z.object({
  data: z.object({
    store: apiStoreCardSchema,
    page: z.object({
      sections: z.array(z.unknown()),
      published_at: z.nullable(z.string()),
    }),
  }),
});

/** A photo of one of the store's products, which a section names by `image_key`. */
const pagePhotoSchema = z.object({
  image_key: z.string(),
  urls: urlsSchema,
  width: z.number(),
  height: z.number(),
  alt_text: z.nullable(z.string()),
  product_id: z.number(),
  /** Null when the product isn't active. */
  product_name: z.nullable(z.string()),
});

/** The store's goods that its landing page sections show (contracts/public.md, page-data). */
export const apiPageGoodsSchema = z.object({
  products: z.array(apiProductCardSchema),
  categories: z.array(z.extend(categorySchema, { product_ids: z.array(z.number()) })),
  photos: z.array(pagePhotoSchema),
});

export const apiPageDataAnswerSchema = z.object({
  data: apiPageGoodsSchema,
});

export const apiStoreUnavailableSchema = z.object({
  store: z.object({
    slug: z.string(),
    name: z.string(),
  }),
});

export const apiVariantAvailabilitySchema = z.object({
  variant_id: z.number(),
  available: z.number(),
  purchasable: z.boolean(),
});

export const paginationMetaSchema = z.object({
  current_page: z.number(),
  last_page: z.number(),
  per_page: z.number(),
  total: z.number(),
});

export const apiHomeSchema = z.object({
  data: z.object({
    featured: z.array(apiProductCardSchema),
    stores: z.array(apiStoreCardSchema),
    windows: z.record(z.string(), z.array(apiProductCardSchema)),
    street_open: z.nullable(z.string()),
  }),
});

export const apiStoresPageSchema = z.object({
  data: z.array(apiStoreCardSchema),
  meta: z.extend(paginationMetaSchema, { all_total: z.number() }),
});

export const apiSearchSchema = z.object({
  data: z.array(apiProductCardSchema),
  meta: paginationMetaSchema,
});

export const apiStoreProductsSchema = z.object({
  data: z.array(apiProductCardSchema),
  meta: paginationMetaSchema,
});

export const apiAvailabilityAnswerSchema = z.object({
  data: z.array(apiVariantAvailabilitySchema),
});

export type ApiStoreCard = z.infer<typeof apiStoreCardSchema>;
export type ApiProductCard = z.infer<typeof apiProductCardSchema>;
export type ApiProductPage = z.infer<typeof apiProductPageSchema>;
export type ApiVariantAvailability = z.infer<typeof apiVariantAvailabilitySchema>;
export type ApiCardImage = z.infer<typeof cardImageSchema>;
export type ApiPagePhoto = z.infer<typeof pagePhotoSchema>;
export type ApiPageGoods = z.infer<typeof apiPageGoodsSchema>;
export type ApiProductImage = z.infer<typeof apiProductImageSchema>;
export type ApiVariant = z.infer<typeof variantSchema>;
export type ApiTheme = z.infer<typeof themeSchema>;
