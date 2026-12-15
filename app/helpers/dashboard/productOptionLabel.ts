import { isolate } from "@/app/helpers/global/isolate";
import type { ProductFormTexts } from "@/app/helpers/dashboard/productFormValidation";
import type { ProductFormVersionValues } from "@/app/lib/dashboard/productFormSchema";

/** An option's name for messages and accessible names: "Small, Oat". */
export function optionLabel(
  attributes: ProductFormVersionValues["attributes"],
  texts: ProductFormTexts,
  joiner: string,
): string {
  if (attributes.length === 0) return texts.options.unnamed;
  return attributes.map(({ value }) => isolate(value)).join(joiner);
}
