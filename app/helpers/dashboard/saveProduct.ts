import {
  optionFields,
  optionsToArchive,
  optionWrites,
  sendOptionWrites,
} from "@/app/helpers/dashboard/productOptionSave";
import { isActive } from "@/app/helpers/dashboard/productOptionRows";
import {
  deleteRemovedPhotos,
  photoOrderWrites,
  photosToDelete,
  saveNewPhotos,
} from "@/app/helpers/dashboard/productPhotoSave";
import { sendOptionRenames } from "@/app/helpers/dashboard/productRenameSave";
import { sendProductChange, type ProductBody } from "@/app/helpers/dashboard/productRequests";
import { failureOf, type SaveFailure, type SaveRun } from "@/app/helpers/dashboard/productSaveRun";
import { apiVendorProductAnswerSchema } from "@/app/lib/dashboard/vendorProductSchemas";
import type { ProductFormValues } from "@/app/lib/dashboard/productFormSchema";
import type { VendorProduct } from "@/app/lib/dashboard/vendorTypes";

/*
  The order of a save (plan 07, Phase 3). Each step sends only what differs
  from the product as it was last read, so a save that is tried again after a
  failure repeats nothing:
  1. create the product, or change its details,
  2. rename the kinds of options, then add, change and bring back options,
  3. change the status,
  4. archive the removed options,
  5. delete the removed photos,
  6. upload the new photos,
  7. save the order of the photos.
*/

/** The details that differ, without the status. */
function detailChanges(values: ProductFormValues, product: VendorProduct): ProductBody {
  const description = values.description.trim();
  const { categoryId } = values;
  return {
    ...(values.name !== product.name && { name: values.name }),
    ...(values.slug !== product.slug && { slug: values.slug }),
    ...(description !== product.description.trim() && { description }),
    // A hidden category reads as none: it is changed only when another one is chosen.
    ...(categoryId !== "" &&
      categoryId !== product.category?.id && { category_id: Number(categoryId) }),
  };
}

async function sendProductPatch(
  body: ProductBody,
  { storeId, locale }: SaveRun,
  product: VendorProduct,
): Promise<SaveFailure | null> {
  if (Object.keys(body).length === 0) return null;
  const answer = await sendProductChange({
    method: "PATCH",
    path: `/bff/vendor/products/${product.id}`,
    body: { ...body, store_id: storeId },
    locale,
  });
  return answer.ok ? null : failureOf(answer.problem);
}

const statusChange = (values: ProductFormValues, product: VendorProduct): ProductBody =>
  values.status === product.status ? {} : { status: values.status };

/** A new product is made whole, with its options and their units. */
function newProductBody({ values, storeId }: SaveRun): ProductBody {
  return {
    store_id: storeId,
    name: values.name,
    slug: values.slug,
    description: values.description.trim(),
    category_id: Number(values.categoryId),
    status: values.status,
    variants: values.versions.filter(isActive).map((row, position) => ({
      ...optionFields(row),
      on_hand: row.onHand,
      position,
    })),
  };
}

/** Step 1 of a new product. */
export async function createProduct(
  run: SaveRun,
): Promise<{ ok: true; productId: string } | { ok: false; failure: SaveFailure }> {
  const answer = await sendProductChange({
    method: "POST",
    path: "/bff/vendor/products",
    body: newProductBody(run),
    locale: run.locale,
  });
  if (!answer.ok) {
    const rowKeys = run.values.versions.filter(isActive).map((row) => row.key);
    return { ok: false, failure: failureOf(answer.problem, undefined, rowKeys) };
  }
  const created = apiVendorProductAnswerSchema.safeParse(answer.body);
  // The API said yes, but which product it made can't be read here.
  if (!created.success) return { ok: false, failure: { problem: { kind: "lost" } } };
  return { ok: true, productId: String(created.data.data.id) };
}

/** Step 1 of a saved product. */
export function saveDetails(run: SaveRun, product: VendorProduct): Promise<SaveFailure | null> {
  return sendProductPatch(detailChanges(run.values, product), run, product);
}

/** Steps 2 to 7. */
export async function saveAfterDetails(
  run: SaveRun,
  product: VendorProduct,
): Promise<SaveFailure | null> {
  const renamed = await sendOptionRenames(run, product);
  if (!renamed.ok) return renamed.failure;
  // It holds the new names, so the writes below don't send them again.
  const current = renamed.product;
  const { values } = run;
  return (
    (await sendOptionWrites(optionWrites(values.versions, current.variants), run, current)) ??
    (await sendProductPatch(statusChange(values, current), run, current)) ??
    (await sendOptionWrites(optionsToArchive(values.versions, current.variants), run, current)) ??
    (await deleteRemovedPhotos(run, current)) ??
    (await saveNewPhotos(run, current))
  );
}

/** Whether the product as read holds everything the form asks for. */
export function isSaved(
  values: ProductFormValues,
  product: VendorProduct,
  knownPhotos: ReadonlySet<string>,
): boolean {
  const sortOrders = new Map(product.images.map(({ id, sort_order }) => [id, sort_order]));
  const changes = [
    ...Object.keys(detailChanges(values, product)),
    ...Object.keys(statusChange(values, product)),
    ...optionWrites(values.versions, product.variants),
    ...optionsToArchive(values.versions, product.variants),
    ...photosToDelete(values.photos, product, knownPhotos),
    ...values.photos.filter((photo) => !photo.id),
    ...photoOrderWrites(values.photos, sortOrders),
  ];
  return changes.length === 0;
}
