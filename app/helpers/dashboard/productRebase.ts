import { variantsOfRows } from "@/app/helpers/dashboard/productOptionSave";
import type { ProductFormValues } from "@/app/lib/dashboard/productFormSchema";
import type { VendorProduct } from "@/app/lib/dashboard/vendorTypes";

/**
 * The form's values with the ids the server holds now, after a save that did
 * not finish: an option or a photo that arrived is not sent a second time.
 * What the seller typed stays.
 *
 * `previous` is the product as it was read before the save, and `lostKey` the
 * photo whose upload got no answer.
 */
export function withServerIds(
  values: ProductFormValues,
  fresh: VendorProduct,
  previous: VendorProduct | null,
  lostKey: string | null,
): ProductFormValues {
  const twins = variantsOfRows(values.versions, fresh.variants);
  const versions = values.versions.map((row) => ({ ...row, id: twins.get(row.key)?.id }));

  const expected = new Set([
    ...(previous?.images.map((image) => image.id) ?? []),
    ...values.photos.map((photo) => photo.id),
  ]);
  const arrived = fresh.images.filter(({ id }) => !expected.has(id));
  // Only one upload was waiting, so only one new photo can be the lost one.
  const photos =
    lostKey && arrived.length === 1
      ? values.photos.map((photo) =>
          photo.key === lostKey ? { ...photo, id: arrived[0].id } : photo,
        )
      : values.photos;

  return { ...values, versions, photos };
}
