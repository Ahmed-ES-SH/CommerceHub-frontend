import { optionLabel } from "@/app/helpers/dashboard/productOptionLabel";
import type { OptionRefusal } from "@/app/helpers/dashboard/productOptionRows";
import type { ProductFormTexts } from "@/app/helpers/dashboard/productFormValidation";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import {
  PRODUCT_OPTION_TEXT_MAX,
  type ProductFormVersionValues,
} from "@/app/lib/dashboard/productFormSchema";
import type { Locale } from "@/app/lib/global/locales";

/* What the options panel says after a change (build notes 6, Options and Messages). */

export function refusalText(refusal: OptionRefusal, texts: ProductFormTexts): string {
  switch (refusal.reason) {
    case "empty":
      return texts.options.valueRequired;
    case "tooLong":
      return formatMessage(texts.options.textTooLong, { max: PRODUCT_OPTION_TEXT_MAX });
    case "characters":
      return texts.options.textCharacters;
    case "limit":
      return texts.options.full;
    case "lastVersion":
      return texts.fields.versionRequired;
    case "duplicate":
      return formatMessage(texts.options.alreadyListed, { option: isolate(refusal.value) });
  }
}

export function archivedText(
  archived: ProductFormVersionValues[],
  texts: ProductFormTexts,
  locale: Locale,
  joiner: string,
): string | null {
  if (archived.length === 0) return null;
  if (archived.length > 1) {
    return formatPlural(texts.options.archivedSeveral, archived.length, locale);
  }
  return formatMessage(texts.options.archivedOne, {
    option: optionLabel(archived[0].attributes, texts, joiner),
  });
}
