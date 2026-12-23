import { sendProductChange, type ProductBody } from "@/app/helpers/dashboard/productRequests";
import { isActive } from "@/app/helpers/dashboard/productOptionRows";
import { combinationOf } from "@/app/helpers/dashboard/productOptionText";
import { failureOf, type SaveFailure, type SaveRun } from "@/app/helpers/dashboard/productSaveRun";
import type { ProductFormVersionValues } from "@/app/lib/dashboard/productFormSchema";
import type { VendorProduct, VendorProductVariant } from "@/app/lib/dashboard/vendorTypes";

/*
  The options of a saved product: which ones the form adds, changes, brings
  back and removes, and the requests for them. The API never deletes an option
  and keeps its combination and SKU, so a removed one that comes back is the
  same one again.
*/

type Row = ProductFormVersionValues;

type OptionWrite = {
  rowKey: string;
  /** null for an option the product doesn't have yet. */
  variantId: string | null;
  body: ProductBody;
};

/** Each row's saved option: the one of its id, else the unclaimed one with its combination. */
export function variantsOfRows(
  rows: Row[],
  variants: VendorProductVariant[],
): Map<string, VendorProductVariant> {
  const claimed = new Set(rows.map((row) => row.id));
  const unclaimed = new Map(
    variants
      .filter((variant) => !claimed.has(variant.id))
      .map((variant) => [
        combinationOf(variant.attributes.map((each) => ({ kind: "", ...each }))),
        variant,
      ]),
  );
  return new Map(
    rows.flatMap((row) => {
      const variant =
        variants.find((each) => each.id === row.id) ?? unclaimed.get(combinationOf(row.attributes));
      return variant ? [[row.key, variant] as const] : [];
    }),
  );
}

const attributesOf = (row: Row) =>
  Object.fromEntries(row.attributes.map(({ name, value }) => [name, value]));

/** The fields an option is created with, apart from its units. */
export function optionFields(row: Row) {
  return {
    sku: row.sku,
    attributes: attributesOf(row),
    price_cents: row.priceCents,
    compare_at_price_cents: row.compareAtPriceCents,
  };
}

/** The API reorders the keys of the attributes, so they are compared by name. */
function sameAttributes(row: Row, variant: VendorProductVariant): boolean {
  const saved = new Map(variant.attributes.map(({ name, value }) => [name, value]));
  return (
    row.attributes.length === saved.size &&
    row.attributes.every(({ name, value }) => saved.get(name) === value)
  );
}

function changedFields(row: Row, variant: VendorProductVariant): ProductBody {
  const next = optionFields(row);
  return {
    ...(next.sku !== variant.sku && { sku: next.sku }),
    ...(!sameAttributes(row, variant) && { attributes: next.attributes }),
    ...(next.price_cents !== variant.price_cents && { price_cents: next.price_cents }),
    ...(next.compare_at_price_cents !== variant.compare_at_price_cents && {
      compare_at_price_cents: next.compare_at_price_cents,
    }),
    ...(variant.status === "archived" && { status: "active" }),
  };
}

/*
  When the order of the options on sale changed, or a new one goes between
  saved ones, each takes its index among them; one already saved at that
  position is not sent. Otherwise saved options keep their positions, and a new
  one at the end gets a place after all the saved options.
*/
function positionsOf(
  rows: Row[],
  twins: Map<string, VendorProductVariant>,
  variants: VendorProductVariant[],
): (number | undefined)[] {
  const formOrder = rows.flatMap((row) => twins.get(row.key)?.id ?? []);
  const savedOrder = variants.flatMap(({ id }) => (formOrder.includes(id) ? [id] : []));
  const moved = formOrder.some((id, index) => id !== savedOrder[index]);
  const lastSaved = rows.findLastIndex((row) => twins.has(row.key));
  const inserted = rows.some((row, index) => index < lastSaved && !twins.has(row.key));
  return rows.map((row, index) => {
    const variant = twins.get(row.key);
    if (moved || inserted) return variant?.position === index ? undefined : index;
    return variant ? undefined : variants.length + index;
  });
}

/** The saved options to change first, which can free a SKU, then the new ones. */
export function optionWrites(versions: Row[], variants: VendorProductVariant[]): OptionWrite[] {
  const rows = versions.filter(isActive);
  const twins = variantsOfRows(versions, variants);
  const positions = positionsOf(rows, twins, variants);
  const writes = rows.flatMap((row, index): OptionWrite[] => {
    const variant = twins.get(row.key);
    const position = positions[index];
    const placed = position === undefined ? {} : { position };
    if (!variant) {
      const body = { ...optionFields(row), ...placed, on_hand: row.onHand };
      return [{ rowKey: row.key, variantId: null, body }];
    }
    const body = { ...changedFields(row, variant), ...placed };
    if (Object.keys(body).length === 0) return [];
    return [{ rowKey: row.key, variantId: variant.id, body }];
  });
  return writes.sort((first, second) => Number(!first.variantId) - Number(!second.variantId));
}

/** The options the seller removed that are still on sale. */
export function optionsToArchive(versions: Row[], variants: VendorProductVariant[]): OptionWrite[] {
  const onSale = new Set(variants.filter(({ status }) => status === "active").map(({ id }) => id));
  return versions.flatMap(({ key, id, status }) =>
    status === "archived" && id && onSale.has(id)
      ? [{ rowKey: key, variantId: id, body: { status: "archived" } }]
      : [],
  );
}

/** One request after the other: the first one that fails stops the save. */
export async function sendOptionWrites(
  writes: OptionWrite[],
  { storeId, locale }: SaveRun,
  product: VendorProduct,
): Promise<SaveFailure | null> {
  const path = `/bff/vendor/products/${product.id}/variants` as const;
  for (const { rowKey, variantId, body } of writes) {
    const answer = await sendProductChange({
      method: variantId ? "PATCH" : "POST",
      path: variantId ? `${path}/${variantId}` : path,
      body: { ...body, store_id: storeId },
      locale,
    });
    if (!answer.ok) return failureOf(answer.problem, rowKey);
  }
  return null;
}
