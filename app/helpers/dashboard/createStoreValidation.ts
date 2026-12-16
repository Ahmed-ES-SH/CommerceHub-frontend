import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import {
  STORE_DESCRIPTION_MAX,
  STORE_NAME_MAX,
  STORE_SLUG_MAX,
  type CreateStoreSchemaMessages,
} from "@/app/lib/dashboard/createStoreSchema";
import type { Messages } from "@/app/lib/global/translations";

/*
  The checks of the Create store form: the words the schema uses and the
  message of every field that is wrong.
*/

export type CreateStoreTexts = Messages["createStore"];

export type CreateStoreField = "name" | "slug" | "description" | "color" | "photo" | "logo";

export type CreateStoreFieldErrors = Partial<Record<CreateStoreField, string>>;

/** The words the schema checks with, in the page's language. */
export function createStoreSchemaMessages(texts: CreateStoreTexts): CreateStoreSchemaMessages {
  return {
    nameRequired: texts.fields.nameRequired,
    nameTooLong: formatMessage(texts.fields.nameTooLong, { max: STORE_NAME_MAX }),
    slugRequired: texts.fields.addressPattern,
    slugPattern: texts.fields.addressPattern,
    slugTooLong: formatMessage(texts.fields.addressTooLong, { max: STORE_SLUG_MAX }),
    descriptionRequired: texts.fields.descriptionRequired,
    descriptionTooLong: formatMessage(texts.fields.descriptionTooLong, {
      max: STORE_DESCRIPTION_MAX,
    }),
    colorInvalid: texts.fields.colorInvalid,
    imageTooLarge: (fileName, maxMb) =>
      formatMessage(texts.fields.imageTooLarge, { file: isolate(fileName), max: maxMb }),
    imageWrongType: (fileName) => formatMessage(texts.fields.imageWrongType, { file: isolate(fileName) }),
  };
}
