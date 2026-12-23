import { sendProductChange } from "@/app/helpers/dashboard/productRequests";
import { failureOf, type SaveFailure, type SaveRun } from "@/app/helpers/dashboard/productSaveRun";
import { uploadProductPhoto } from "@/app/helpers/dashboard/uploadProductPhoto";
import type { ProductFormPhoto } from "@/app/lib/dashboard/productFormSchema";
import type { VendorProduct } from "@/app/lib/dashboard/vendorTypes";

/*
  The photo steps of a save: delete the removed ones, upload the new ones one
  by one, then put them in order. A photo's alt text stays empty; the pages
  use the product's name.
*/

/** The saved photos the seller removed. */
export function photosToDelete(
  photos: ProductFormPhoto[],
  product: VendorProduct,
  known: ReadonlySet<string>,
): string[] {
  const kept = new Set(photos.map((photo) => photo.id));
  return product.images.flatMap(({ id }) => (known.has(id) && !kept.has(id) ? [id] : []));
}

/** Nothing when the photos already stand in the form's order. */
export function photoOrderWrites(
  photos: ProductFormPhoto[],
  sortOrders: ReadonlyMap<string, number>,
): { id: string; sortOrder: number }[] {
  const inForm = photos.flatMap(({ id }) => {
    const sortOrder = id ? sortOrders.get(id) : undefined;
    return id && sortOrder !== undefined ? [{ id, sortOrder }] : [];
  });
  const inOrder = inForm.every(
    (photo, index) => index === 0 || inForm[index - 1].sortOrder < photo.sortOrder,
  );
  if (inOrder) return [];
  return inForm.flatMap(({ id, sortOrder }, index) =>
    sortOrder === index ? [] : [{ id, sortOrder: index }],
  );
}

export async function deleteRemovedPhotos(
  { values, storeId, locale, knownPhotos }: SaveRun,
  product: VendorProduct,
): Promise<SaveFailure | null> {
  for (const id of photosToDelete(values.photos, product, knownPhotos)) {
    const answer = await sendProductChange({
      method: "DELETE",
      path: `/bff/vendor/products/${product.id}/images/${id}`,
      body: { store_id: storeId },
      locale,
    });
    // A photo that is gone already is what was asked for.
    if (!answer.ok && answer.problem.kind !== "gone") return failureOf(answer.problem);
  }
  return null;
}

type Uploads = {
  /** The form's photos, with the ids the uploads gave. */
  photos: ProductFormPhoto[];
  sortOrders: Map<string, number>;
  failure: SaveFailure | null;
  /** Nothing more should be sent: the problem was not one of a single file. */
  stopped: boolean;
};

/** One by one. A photo the API can't take doesn't stop the others. */
async function uploadNewPhotos(
  { values, storeId, locale, photos: host }: SaveRun,
  product: VendorProduct,
): Promise<Uploads> {
  const uploads: Uploads = {
    photos: [...values.photos],
    sortOrders: new Map(product.images.map(({ id, sort_order }) => [id, sort_order])),
    failure: null,
    stopped: false,
  };
  const refused: string[] = [];

  for (const [index, photo] of values.photos.entries()) {
    const file = photo.id ? undefined : host.fileOf(photo.key);
    if (!file) continue;
    host.uploading(photo.key, 0);
    const upload = await uploadProductPhoto({
      productId: product.id,
      storeId,
      locale,
      file,
      onProgress: (percent) => host.uploading(photo.key, percent),
    });
    if (upload.ok) {
      host.uploaded(photo.key, upload.photo);
      uploads.photos[index] = { ...photo, id: upload.photo.id };
      uploads.sortOrders.set(upload.photo.id, upload.photo.sortOrder);
      continue;
    }
    const { kind } = upload.problem;
    host.failed(photo.key, kind !== "lost");
    refused.push(photo.fileName);
    uploads.failure = { problem: upload.problem, photos: refused };
    uploads.stopped = kind !== "invalid" && kind !== "refused";
    if (uploads.stopped) break;
  }
  return uploads;
}

async function savePhotoOrder(
  { storeId, locale }: SaveRun,
  productId: string,
  writes: ReturnType<typeof photoOrderWrites>,
): Promise<SaveFailure | null> {
  for (const { id, sortOrder } of writes) {
    const answer = await sendProductChange({
      method: "PATCH",
      path: `/bff/vendor/products/${productId}/images/${id}`,
      body: { store_id: storeId, sort_order: sortOrder },
      locale,
    });
    if (!answer.ok && answer.problem.kind !== "gone") return failureOf(answer.problem);
  }
  return null;
}

/** Steps 6 and 7. A photo that didn't upload is named after the order is saved. */
export async function saveNewPhotos(
  run: SaveRun,
  product: VendorProduct,
): Promise<SaveFailure | null> {
  const { photos, sortOrders, failure, stopped } = await uploadNewPhotos(run, product);
  if (stopped) return failure;
  const writes = photoOrderWrites(photos, sortOrders);
  return (await savePhotoOrder(run, product.id, writes)) ?? failure;
}
