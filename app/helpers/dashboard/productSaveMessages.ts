import type { SaveFailure } from "@/app/helpers/dashboard/productSaveRun";
import type { ProductFormTexts } from "@/app/helpers/dashboard/productFormValidation";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { PRODUCT_PHOTO_MAX_MB } from "@/app/lib/dashboard/productPhoto";

/* What the form says above itself after a save that did not finish. */

/** The API's words for too many options or option names. */
const OPTION_LIMIT_FIELDS = ["variants", "attributes"];

export function saveFailureText(
  { problem, refused = [], photos }: SaveFailure,
  texts: ProductFormTexts,
  joiner: string,
): string {
  if (problem.kind === "demo") return texts.photos.demo;
  if (photos) {
    const files = photos.map(isolate).join(joiner);
    const refusedFile = problem.kind === "invalid" || problem.kind === "refused";
    const text = refusedFile ? texts.failures.photoRefused : texts.failures.photoFailed;
    return formatMessage(text, { files, max: PRODUCT_PHOTO_MAX_MB });
  }
  if (problem.kind === "lost") return texts.failures.lost;
  if (problem.kind === "tooMany") return texts.failures.tooMany;
  if (problem.kind === "busy") return texts.failures.busy;
  if (refused.some(({ field }) => OPTION_LIMIT_FIELDS.includes(field))) {
    return texts.failures.optionLimits;
  }
  return texts.failures.refused;
}

/** The address to try instead when the typed one is taken. */
export function nextFreeSlug(slug: string): string {
  const match = /^(.*)-(\d+)$/.exec(slug);
  const stem = match ? match[1] : slug;
  const number = match ? Number(match[2]) + 1 : 2;
  return `${stem}-${number}`;
}
