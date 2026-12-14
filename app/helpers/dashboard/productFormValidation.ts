import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import {
  PRODUCT_DESCRIPTION_MAX,
  PRODUCT_NAME_MAX,
  PRODUCT_SKU_MAX,
  PRODUCT_SLUG_MAX,
  type ProductFormSchemaMessages,
} from "@/app/lib/dashboard/productFormSchema";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

export type ProductFormTexts = Messages["productForm"];

/** The words the schema checks with, in the page's language. */
export function productFormSchemaMessages(
  texts: ProductFormTexts,
  locale: Locale,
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
    priceRequired: texts.fields.priceRequired,
    oldPriceUnreadable: texts.fields.oldPriceUnreadable,
    stockWhole: texts.fields.stockWhole,
    compareAtNotHigher: (priceCents) =>
      formatMessage(texts.fields.oldPriceNotHigher, {
        price: formatMoney(priceCents, locale),
      }),
    versionRequired: texts.fields.versionRequired,
  };
}
