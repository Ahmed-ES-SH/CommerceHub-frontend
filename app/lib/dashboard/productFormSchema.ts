import { z } from "zod";
import { STORE_SLUG_PATTERN } from "@/app/lib/dashboard/createStoreSchema";
import type { VendorProduct } from "@/app/lib/dashboard/vendorTypes";

/*
  The shape of a product a seller sends (specs/001-remaining-screens/
  data-model.md, Product and Variant). The versions are a list from the
  start: part 1 fills one entry, part 2 adds rows without changing the
  schema.
*/

/** The limits the API enforces (StoreProductRequest, CatalogLimits). */
export const PRODUCT_NAME_MAX = 160;
export const PRODUCT_SLUG_MAX = 180;
export const PRODUCT_DESCRIPTION_MAX = 10_000;
export const PRODUCT_SKU_MAX = 64;
export const PRODUCT_PRICE_MAX_CENTS = 10_000_000_000;
export const PRODUCT_STOCK_MAX = 1_000_000;

export type ProductFormSchemaMessages = {
  nameRequired: string;
  nameTooLong: string;
  slugRequired: string;
  slugPattern: string;
  slugTooLong: string;
  descriptionTooLong: string;
  categoryRequired: string;
  skuRequired: string;
  skuTooLong: string;
  priceRequired: string;
  priceTooHigh: string;
  oldPriceUnreadable: string;
  stockWhole: string;
  stockTooHigh: string;
  /** The price is written in the page's money format. */
  compareAtNotHigher: (priceCents: number) => string;
  versionRequired: string;
};

const versionSchema = (messages: ProductFormSchemaMessages) =>
  z
    .object({
      id: z.string().optional(),
      sku: z
        .string()
        .trim()
        .min(1, { error: messages.skuRequired })
        .max(PRODUCT_SKU_MAX, { error: messages.skuTooLong }),
      priceCents: z
        .number({ error: messages.priceRequired })
        .nullable()
        .superRefine((value, context) => {
          if (value === null || !Number.isInteger(value) || value < 0) {
            context.addIssue({ code: "custom", message: messages.priceRequired });
          } else if (value > PRODUCT_PRICE_MAX_CENTS) {
            context.addIssue({ code: "custom", message: messages.priceTooHigh });
          }
        }),
      compareAtPriceCents: z
        .number({ error: messages.oldPriceUnreadable })
        .max(PRODUCT_PRICE_MAX_CENTS, { error: messages.priceTooHigh })
        .nullable(),
      // An empty field is NaN. It is refused by the rule, not by the type, because
      // a wrong type would skip the old price check below.
      onHand: z
        .union([z.number(), z.nan()], { error: messages.stockWhole })
        .refine((value) => Number.isSafeInteger(value) && value >= 0, {
          error: messages.stockWhole,
        })
        .refine((value) => !(value > PRODUCT_STOCK_MAX), { error: messages.stockTooHigh }),
    })
    .superRefine((version, context) => {
      if (version.compareAtPriceCents === null || version.priceCents === null) return;
      if (version.compareAtPriceCents <= version.priceCents) {
        context.addIssue({
          code: "custom",
          path: ["compareAtPriceCents"],
          message: messages.compareAtNotHigher(version.priceCents),
        });
      }
    });

export function productFormSchema(messages: ProductFormSchemaMessages) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(1, { error: messages.nameRequired })
      .max(PRODUCT_NAME_MAX, { error: messages.nameTooLong }),
    slug: z
      .string()
      .trim()
      .min(1, { error: messages.slugRequired })
      .max(PRODUCT_SLUG_MAX, { error: messages.slugTooLong })
      .regex(STORE_SLUG_PATTERN, { error: messages.slugPattern }),
    description: z.string().max(PRODUCT_DESCRIPTION_MAX, { error: messages.descriptionTooLong }),
    categoryId: z.string().min(1, { error: messages.categoryRequired }),
    status: z.enum(["active", "draft", "archived"]),
    versions: z
      .array(versionSchema(messages))
      .min(1, { error: messages.versionRequired }),
  });
}

export type ProductFormValues = z.infer<ReturnType<typeof productFormSchema>>;
export type ProductFormVersionValues = ProductFormValues["versions"][number];

const emptyVersion = (): ProductFormVersionValues => ({
  sku: "",
  priceCents: null,
  compareAtPriceCents: null,
  onHand: 0,
});

/** What the form starts from: an empty product, or the saved one. */
export function productFormDefaults(product: VendorProduct | null): ProductFormValues {
  if (!product) {
    return {
      name: "",
      slug: "",
      description: "",
      categoryId: "",
      status: "active",
      versions: [emptyVersion()],
    };
  }
  return {
    name: product.name,
    slug: product.slug,
    description: product.description,
    categoryId: product.category?.id ?? "",
    status: product.status,
    versions: product.variants.map((variant) => ({
      id: variant.id,
      sku: variant.sku,
      priceCents: variant.price_cents,
      compareAtPriceCents: variant.compare_at_price_cents,
      onHand: variant.on_hand,
    })),
  };
}
