import { normalText } from "@/app/helpers/dashboard/productOptionText";
import { sendProductChange, type SaveProblem } from "@/app/helpers/dashboard/productRequests";
import type { SaveFailure, SaveRun } from "@/app/helpers/dashboard/productSaveRun";
import { mapAttributes } from "@/app/helpers/website/catalogMappers";
import type { ProductOptionKind } from "@/app/lib/dashboard/productFormSchema";
import {
  apiVendorProductAnswerSchema,
  type ApiVendorProduct,
} from "@/app/lib/dashboard/vendorProductSchemas";
import type { VendorProduct, VendorProductVariant } from "@/app/lib/dashboard/vendorTypes";

/*
  The start of a save's option step: a kind the seller renamed (such as "Size")
  is renamed on every option in one request. Option by option, a product with 3
  option names would pass through 4 and be refused.
*/

type KindRename = { kindKey: string; from: string; to: string };

/**
 * The saved kinds that have another name now. A name that stays on any option,
 * removed ones included, can't be taken by this request: then nothing is sent
 * here, and the options are written one by one.
 */
function kindRenames(
  kinds: ProductOptionKind[],
  variants: VendorProductVariant[],
): KindRename[] {
  const renames = kinds.flatMap(({ key, name, savedName }) =>
    savedName && savedName !== name ? [{ kindKey: key, from: savedName, to: name }] : [],
  );
  const leaving = new Set(renames.map(({ from }) => normalText(from)));
  const inUse = new Set(
    variants.flatMap(({ attributes }) => attributes.map(({ name }) => normalText(name))),
  );
  const allFree = renames.every(
    ({ to }) => leaving.has(normalText(to)) || !inUse.has(normalText(to)),
  );
  return allFree ? renames : [];
}

/** The API's "renames.1.to", as the kind it was sent for. */
function renameFailure(problem: SaveProblem, renames: KindRename[]): SaveFailure {
  if (problem.kind !== "invalid") return { problem };
  const refused = problem.fields.map((name) => {
    const nested = /^renames\.(\d+)\.(from|to)$/.exec(name);
    return nested
      ? { field: nested[2], kindKey: renames[Number(nested[1])]?.kindKey }
      : { field: name };
  });
  return { problem, refused };
}

/*
  Only the names are taken from the answer: a price or SKU changed elsewhere
  meanwhile must not read as a change the seller made.
*/
function withNewNames(product: VendorProduct, answer: ApiVendorProduct): VendorProduct {
  const records = new Map(answer.variants.map(({ id, attributes }) => [String(id), attributes]));
  const variants = product.variants.map((variant) => {
    const record = records.get(variant.id);
    return record ? { ...variant, ...mapAttributes(record, product.name) } : variant;
  });
  return { ...product, variants };
}

/** The product with the new names, which the rest of the save works on. */
export async function sendOptionRenames(
  { values, storeId, locale }: SaveRun,
  product: VendorProduct,
): Promise<{ ok: true; product: VendorProduct } | { ok: false; failure: SaveFailure }> {
  const renames = kindRenames(values.optionKinds, product.variants);
  if (renames.length === 0) return { ok: true, product };
  const answer = await sendProductChange({
    method: "POST",
    path: `/bff/vendor/products/${product.id}/option-renames`,
    body: { renames: renames.map(({ from, to }) => ({ from, to })), store_id: storeId },
    locale,
  });
  if (!answer.ok) return { ok: false, failure: renameFailure(answer.problem, renames) };
  const renamed = apiVendorProductAnswerSchema.safeParse(answer.body);
  // The API said yes, but what the options are called now can't be read here.
  if (!renamed.success) return { ok: false, failure: { problem: { kind: "lost" } } };
  return { ok: true, product: withNewNames(product, renamed.data.data) };
}
