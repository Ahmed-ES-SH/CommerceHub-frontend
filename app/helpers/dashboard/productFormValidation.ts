import { optionLabel } from "@/app/helpers/dashboard/productOptionLabel";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import {
  PRODUCT_DESCRIPTION_MAX,
  PRODUCT_NAME_MAX,
  PRODUCT_OPTION_TEXT_MAX,
  PRODUCT_PRICE_MAX_CENTS,
  PRODUCT_SKU_MAX,
  PRODUCT_SLUG_MAX,
  PRODUCT_STOCK_MAX,
  type ProductFormSchemaMessages,
} from "@/app/lib/dashboard/productFormSchema";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

export type ProductFormTexts = Messages["productForm"];

/** The words the schema checks with, in the page's language. */
export function productFormSchemaMessages(
  texts: ProductFormTexts,
  locale: Locale,
  joiner: string,
): ProductFormSchemaMessages {
  return {
    nameRequired: texts.fields.nameRequired,
    nameTooLong: formatMessage(texts.fields.nameTooLong, { max: PRODUCT_NAME_MAX }),
    slugRequired: texts.fields.addressRequired,
    slugPattern: texts.fields.addressPattern,
    slugTooLong: formatMessage(texts.fields.addressTooLong, { max: PRODUCT_SLUG_MAX }),
    descriptionTooLong: formatMessage(texts.fields.descriptionTooLong, {
      max: PRODUCT_DESCRIPTION_MAX,
    }),
    categoryRequired: texts.fields.categoryRequired,
    skuRequired: texts.fields.skuRequired,
    skuTooLong: formatMessage(texts.fields.skuTooLong, { max: PRODUCT_SKU_MAX }),
    skuUsed: (other, removed) => {
      const option = optionLabel(other, texts, joiner);
      return removed
        ? formatMessage(texts.fields.skuHeld, { option })
        : formatMessage(texts.fields.skuTaken, { product: option });
    },
    priceRequired: texts.fields.priceRequired,
    priceTooHigh: formatMessage(texts.fields.priceTooHigh, {
      max: formatMoney(PRODUCT_PRICE_MAX_CENTS, locale),
    }),
    oldPriceUnreadable: texts.fields.oldPriceUnreadable,
    stockWhole: texts.fields.stockWhole,
    stockTooHigh: formatMessage(texts.fields.stockTooHigh, {
      max: formatNumber(PRODUCT_STOCK_MAX, locale),
    }),
    compareAtNotHigher: (priceCents) =>
      formatMessage(texts.fields.oldPriceNotHigher, {
        price: formatMoney(priceCents, locale),
      }),
    versionRequired: texts.fields.versionRequired,
    combinationUsed: (attributes) =>
      formatMessage(texts.options.alreadyListed, { option: optionLabel(attributes, texts, joiner) }),
    kindName: {
      empty: texts.options.nameRequired,
      tooLong: formatMessage(texts.options.textTooLong, { max: PRODUCT_OPTION_TEXT_MAX }),
      characters: texts.options.textCharacters,
      taken: texts.options.nameTaken,
    },
    kindValuesRequired: texts.options.valuesRequired,
  };
}
