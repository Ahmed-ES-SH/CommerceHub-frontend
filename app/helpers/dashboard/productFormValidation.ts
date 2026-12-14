import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import {
  PRODUCT_NAME_MAX,
  type ProductFormSchemaMessages,
} from "@/app/lib/dashboard/productFormSchema";
import { STORE_SLUG_MAX } from "@/app/lib/dashboard/createStoreSchema";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

/*
  The checks of the product form: the words the schema uses and the message
  of every field that is wrong.
*/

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
    slugTooLong: formatMessage(texts.fields.addressTooLong, { max: STORE_SLUG_MAX }),
    categoryRequired: texts.fields.categoryRequired,
    skuRequired: texts.fields.skuRequired,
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
