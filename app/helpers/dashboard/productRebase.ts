import { variantsOfRows } from "@/app/helpers/dashboard/productOptionSave";
import { sameText, valueOfKind } from "@/app/helpers/dashboard/productOptionText";
import type {
  ProductFormValues,
  ProductFormVersionValues,
  ProductOptionKind,
} from "@/app/lib/dashboard/productFormSchema";
import type { VendorProduct, VendorProductVariant } from "@/app/lib/dashboard/vendorTypes";

/*
  The name a kind's options are saved under now. A rename changes no value, so
  the saved options tell whether it arrived. The old name is asked first: after
  a swap of two names both are still in use. A saved kind may have arrived under
  a name the seller has typed over since, so then every name is asked.
*/
function savedNameOf(
  kind: ProductOptionKind,
  rows: ProductFormVersionValues[],
  twins: Map<string, VendorProductVariant>,
): string | undefined {
  const holdsValues = (name: string | undefined) => {
    const matches = rows.flatMap((row) => {
      const value = valueOfKind(row.attributes, kind.key);
      const saved = twins.get(row.key)?.attributes.find((attribute) => attribute.name === name);
      return value !== undefined && saved ? [sameText(saved.value, value)] : [];
    });
    return matches.length > 0 && matches.every(Boolean);
  };
  if (holdsValues(kind.savedName)) return kind.savedName;
  const typed = kind.name.trim();
  // A kind that was never saved must not take another kind's name over its values.
  const names = kind.savedName
    ? [...twins.values()].flatMap(({ attributes }) => attributes.map(({ name }) => name))
    : [];
  return [typed, ...names].find(holdsValues) ?? kind.savedName;
}

/**
 * The form's values with the ids and option names the server holds now, after a
 * save that did not finish: an option, a rename or a photo that arrived is not
 * sent a second time. What the seller typed stays.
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
  const optionKinds = values.optionKinds.map((kind) => ({
    ...kind,
    savedName: savedNameOf(kind, values.versions, twins),
  }));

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

  return { ...values, optionKinds, versions, photos };
}
