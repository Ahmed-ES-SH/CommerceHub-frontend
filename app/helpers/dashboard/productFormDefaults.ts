import { arrangeRows, type OptionRows } from "@/app/helpers/dashboard/productOptionRows";
import { normalText, sameText } from "@/app/helpers/dashboard/productOptionText";
import type {
  ProductFormValues,
  ProductOptionKind,
} from "@/app/lib/dashboard/productFormSchema";
import type { VendorProduct, VendorProductVariant } from "@/app/lib/dashboard/vendorTypes";

/*
  What the product form starts from: an empty product, or the saved one. The
  keys made here are the same every time, so an untouched form is never
  "changed".
*/

/** The kinds of the options on sale, or of all of them when none is. */
function kindsOf(variants: VendorProductVariant[]): ProductOptionKind[] {
  const active = variants.filter((variant) => variant.status === "active");
  const kinds: ProductOptionKind[] = [];
  for (const { attributes } of active.length > 0 ? active : variants) {
    for (const { name, value } of attributes) {
      let kind = kinds.find((known) => sameText(known.name, name));
      if (!kind) {
        kind = { key: `kind-${kinds.length}`, name, savedName: name, values: [] };
        kinds.push(kind);
      }
      if (!kind.values.some((known) => sameText(known, value))) kind.values.push(value);
    }
  }
  return kinds;
}

function savedRows(variants: VendorProductVariant[]): OptionRows {
  const kinds = kindsOf(variants);
  const kindKey = (name: string) =>
    kinds.find((kind) => sameText(kind.name, name))?.key ?? `former-${normalText(name)}`;
  return arrangeRows({
    kinds,
    versions: variants.map((variant) => ({
      key: `saved-${variant.id}`,
      id: variant.id,
      sku: variant.sku,
      priceCents: variant.price_cents,
      compareAtPriceCents: variant.compare_at_price_cents,
      onHand: variant.on_hand,
      attributes: variant.attributes.map(({ name, value }) => ({
        kind: kindKey(name),
        name,
        value,
      })),
      status: variant.status,
    })),
  });
}

export function productFormDefaults(product: VendorProduct | null): ProductFormValues {
  if (!product) {
    return {
      name: "",
      slug: "",
      description: "",
      categoryId: "",
      status: "active",
      photos: [],
      optionMode: "one",
      optionKinds: [],
      versions: [
        {
          key: "first",
          sku: "",
          priceCents: null,
          compareAtPriceCents: null,
          onHand: 0,
          attributes: [],
          status: "active",
        },
      ],
    };
  }

  const { kinds, versions } = savedRows(product.variants);
  const noneActive = versions.every((version) => version.status === "archived");
  return {
    name: product.name,
    slug: product.slug,
    description: product.description,
    categoryId: product.category?.id ?? "",
    status: product.status,
    photos: [...product.images]
      .sort((first, second) => first.sort_order - second.sort_order)
      .map(({ id, url }) => ({ key: `saved-photo-${id}`, id, url, fileName: "" })),
    optionMode: kinds.length > 0 ? "several" : "one",
    optionKinds: kinds,
    // A product's only version has no "Bring back", so an archived product must
    // not leave it archived: the form could never be saved.
    versions:
      kinds.length === 0 && noneActive
        ? versions.map((version, index) => (index === 0 ? { ...version, status: "active" } : version))
        : versions,
  };
}
