import { z } from "zod";
import { normalText, valuesKey } from "@/app/helpers/dashboard/productOptionText";
import { STORE_SLUG_PATTERN } from "@/app/lib/dashboard/createStoreSchema";

/*
  The shape of a product a seller sends (specs/001-remaining-screens/
  data-model.md, Product and Variant). A product is sold as one version, or as
  several options: a row for each combination of the values of its kinds.
*/

/** The limits the API enforces (StoreProductRequest, CatalogLimits). */
export const PRODUCT_NAME_MAX = 160;
export const PRODUCT_SLUG_MAX = 180;
export const PRODUCT_DESCRIPTION_MAX = 10_000;
export const PRODUCT_SKU_MAX = 64;
export const PRODUCT_PRICE_MAX_CENTS = 10_000_000_000;
export const PRODUCT_STOCK_MAX = 1_000_000;
export const PRODUCT_OPTION_KINDS_MAX = 3;
/** Archived options don't count. */
export const PRODUCT_OPTIONS_MAX = 50;
/** For a kind's name and for a value. */
export const PRODUCT_OPTION_TEXT_MAX = 50;
export const PRODUCT_PHOTOS_MAX = 8;
export const PRODUCT_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

/** Why a kind's name or a value can't be used. The API keeps ":" and "|" for itself. */
export function optionTextProblem(text: string): "empty" | "tooLong" | "characters" | null {
  const trimmed = text.trim();
  if (trimmed === "") return "empty";
  if (trimmed.length > PRODUCT_OPTION_TEXT_MAX) return "tooLong";
  return /[:|]/.test(trimmed) ? "characters" : null;
}

const attributeSchema = z.object({
  /** The key of the kind in `optionKinds`. */
  kind: z.string(),
  name: z.string().trim(),
  value: z.string().trim(),
});

const optionKindSchema = z.object({
  key: z.string(),
  name: z.string().trim(),
  /** The name its options are saved under; missing for a kind that isn't saved. */
  savedName: z.string().optional(),
  values: z.array(z.string()),
});

const photoSchema = z.object({
  key: z.string(),
  /** null until the upload is done. */
  id: z.string().nullable(),
  url: z.string(),
  /** The picked file's name. Empty for a photo that was already saved. */
  fileName: z.string(),
});

// Only the types are checked here. The rules are in `versionProblems`, because an
// archived option skips them, and because a wrong type would skip the checks
// between options. An empty or unreadable number is NaN.
const versionSchema = z.object({
  key: z.string(),
  /** Present once the option is saved. */
  id: z.string().optional(),
  attributes: z.array(attributeSchema),
  status: z.enum(["active", "archived"]),
  sku: z.string().trim(),
  priceCents: z.union([z.number(), z.nan()]).nullable(),
  compareAtPriceCents: z.union([z.number(), z.nan()]).nullable(),
  onHand: z.union([z.number(), z.nan()]),
});

export type ProductFormPhoto = z.infer<typeof photoSchema>;
export type ProductOptionKind = z.infer<typeof optionKindSchema>;
export type ProductFormVersionValues = z.infer<typeof versionSchema>;
type Attributes = ProductFormVersionValues["attributes"];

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
  /** Names the other option of this product that has the same SKU, removed or not. */
  skuUsed: (other: Attributes, removed: boolean) => string;
  priceRequired: string;
  priceTooHigh: string;
  oldPriceUnreadable: string;
  stockWhole: string;
  stockTooHigh: string;
  /** The price is written in the page's money format. */
  compareAtNotHigher: (priceCents: number) => string;
  versionRequired: string;
  combinationUsed: (attributes: Attributes) => string;
  kindName: Record<"empty" | "tooLong" | "characters" | "taken", string>;
  kindValuesRequired: string;
};

type Problem = { path: (string | number)[]; message: string };

function versionProblems(
  version: ProductFormVersionValues,
  messages: ProductFormSchemaMessages,
): Problem[] {
  const { sku, priceCents, compareAtPriceCents, onHand } = version;
  const problems: Problem[] = [];
  const refuse = (field: string, message: string) => problems.push({ path: [field], message });

  if (sku === "") refuse("sku", messages.skuRequired);
  else if (sku.length > PRODUCT_SKU_MAX) refuse("sku", messages.skuTooLong);

  if (priceCents === null || !Number.isInteger(priceCents) || priceCents < 0) {
    refuse("priceCents", messages.priceRequired);
  } else if (priceCents > PRODUCT_PRICE_MAX_CENTS) {
    refuse("priceCents", messages.priceTooHigh);
  }

  if (Number.isNaN(compareAtPriceCents)) {
    refuse("compareAtPriceCents", messages.oldPriceUnreadable);
  } else if (compareAtPriceCents !== null && compareAtPriceCents > PRODUCT_PRICE_MAX_CENTS) {
    refuse("compareAtPriceCents", messages.priceTooHigh);
  } else if (
    compareAtPriceCents !== null &&
    priceCents !== null &&
    compareAtPriceCents <= priceCents
  ) {
    refuse("compareAtPriceCents", messages.compareAtNotHigher(priceCents));
  }

  if (!Number.isSafeInteger(onHand) || onHand < 0) refuse("onHand", messages.stockWhole);
  else if (onHand > PRODUCT_STOCK_MAX) refuse("onHand", messages.stockTooHigh);
  return problems;
}

/** Each SKU once in the product. Archived options keep theirs, so they count too. */
function skuProblems(
  versions: ProductFormVersionValues[],
  messages: ProductFormSchemaMessages,
): Problem[] {
  return versions.flatMap((version, index) => {
    if (version.status === "archived" || version.sku === "") return [];
    const other = versions.find((each) => each !== version && each.sku === version.sku);
    if (!other) return [];
    const removed = other.status === "archived";
    return [{ path: [index, "sku"], message: messages.skuUsed(other.attributes, removed) }];
  });
}

function combinationProblems(
  versions: ProductFormVersionValues[],
  messages: ProductFormSchemaMessages,
): Problem[] {
  const seen = new Set<string>();
  return versions.flatMap((version, index) => {
    if (version.status === "archived") return [];
    const combination = valuesKey(version.attributes);
    if (!seen.has(combination)) {
      seen.add(combination);
      return [];
    }
    return [{ path: [index, "attributes"], message: messages.combinationUsed(version.attributes) }];
  });
}

function kindProblems(
  kinds: ProductOptionKind[],
  messages: ProductFormSchemaMessages,
): Problem[] {
  const problems: Problem[] = [];
  const names = new Set<string>();
  kinds.forEach((kind, index) => {
    const name = normalText(kind.name);
    const problem = optionTextProblem(kind.name) ?? (names.has(name) ? "taken" : null);
    if (problem) problems.push({ path: [index, "name"], message: messages.kindName[problem] });
    names.add(name);
    if (kind.values.length === 0) {
      problems.push({ path: [index, "values"], message: messages.kindValuesRequired });
    }
  });
  return problems;
}

export function productFormSchema(
  messages: ProductFormSchemaMessages,
  { categoryRequired }: { categoryRequired: boolean },
) {
  return z
    .object({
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
      categoryId: z.string().min(categoryRequired ? 1 : 0, { error: messages.categoryRequired }),
      status: z.enum(["active", "draft", "archived"]),
      /** In display order: the first one is the main photo. */
      photos: z.array(photoSchema),
      optionMode: z.enum(["one", "several"]),
      optionKinds: z.array(optionKindSchema),
      versions: z.array(versionSchema),
    })
    .superRefine(({ optionMode, optionKinds, versions }, context) => {
      const report = (list: string, problems: Problem[]) => {
        for (const { path, message } of problems) {
          context.addIssue({ code: "custom", path: [list, ...path], message });
        }
      };
      if (versions.every((version) => version.status === "archived")) {
        report("versions", [{ path: [], message: messages.versionRequired }]);
      }
      versions.forEach((version, index) => {
        if (version.status === "archived") return;
        const problems = versionProblems(version, messages);
        report("versions", problems.map(({ path, message }) => ({ path: [index, ...path], message })));
      });
      report("versions", skuProblems(versions, messages));
      if (optionMode === "one") return;
      report("optionKinds", kindProblems(optionKinds, messages));
      report("versions", combinationProblems(versions, messages));
    });
}

export type ProductFormValues = z.infer<ReturnType<typeof productFormSchema>>;
