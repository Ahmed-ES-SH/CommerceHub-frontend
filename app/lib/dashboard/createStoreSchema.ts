import { z } from "zod";

/*
  The shape of a store a seller sends (specs/001-remaining-screens/data-model.md,
  Store). One schema holds the name length, the address pattern, the
  description length and the image limits, so the form and the API agree.
*/

export const STORE_NAME_MAX = 20;
export const STORE_SLUG_MAX = 80;
export const STORE_DESCRIPTION_MAX = 2000;
/** Build notes 08: a logo is an image of at most 2 MB. */
const STORE_LOGO_MAX_MB = 2;
/** The store's photo, for its card and the street directory. */
const STORE_PHOTO_MAX_MB = 4;
const BYTES_PER_MB = 1024 * 1024;

/** The address of a store: lowercase Latin letters, numbers and single hyphens. */
export const STORE_SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** A color code as the seller types it: #RRGGBB. */
const STORE_COLOR_PATTERN = /^#[\da-f]{6}$/i;

export type CreateStoreSchemaMessages = {
  nameRequired: string;
  nameTooLong: string;
  slugRequired: string;
  slugPattern: string;
  slugTooLong: string;
  descriptionRequired: string;
  descriptionTooLong: string;
  colorInvalid: string;
  /** The words depend on the file the seller picked. */
  imageTooLarge: (fileName: string, maxMb: number) => string;
  imageWrongType: (fileName: string) => string;
};

/*
  The rules of the name, the description and the images. Create store and Store
  settings both build their schema from these, so the two pages cannot
  disagree about what a store may be called or look like.
*/
export function storeNameRule(messages: Pick<CreateStoreSchemaMessages, "nameRequired" | "nameTooLong">) {
  return z
    .string()
    .trim()
    .min(1, { error: messages.nameRequired })
    .max(STORE_NAME_MAX, { error: messages.nameTooLong });
}

export function storeDescriptionRule(
  messages: Pick<CreateStoreSchemaMessages, "descriptionRequired" | "descriptionTooLong">,
) {
  return z
    .string()
    .trim()
    .min(1, { error: messages.descriptionRequired })
    .max(STORE_DESCRIPTION_MAX, { error: messages.descriptionTooLong });
}

type ImageMessages = Pick<CreateStoreSchemaMessages, "imageTooLarge" | "imageWrongType">;

/* An image has its own field rule so its error appears as soon as the file is picked. */
function storeImageRule(maxMb: number, messages: ImageMessages) {
  return z.custom<File | null>().superRefine((file, context) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      context.addIssue({ code: "custom", message: messages.imageWrongType(file.name) });
      return;
    }
    if (file.size > maxMb * BYTES_PER_MB) {
      context.addIssue({ code: "custom", message: messages.imageTooLarge(file.name, maxMb) });
    }
  });
}

export function storePhotoRule(messages: ImageMessages) {
  return storeImageRule(STORE_PHOTO_MAX_MB, messages);
}

export function storeLogoRule(messages: ImageMessages) {
  return storeImageRule(STORE_LOGO_MAX_MB, messages);
}

export function createStoreSchema(messages: CreateStoreSchemaMessages) {
  return z.object({
    name: storeNameRule(messages),
    slug: z
      .string()
      .trim()
      .min(1, { error: messages.slugRequired })
      .max(STORE_SLUG_MAX, { error: messages.slugTooLong })
      .regex(STORE_SLUG_PATTERN, { error: messages.slugPattern }),
    description: storeDescriptionRule(messages),
    color: z.string().trim().regex(STORE_COLOR_PATTERN, { error: messages.colorInvalid }),
    photo: storePhotoRule(messages),
    logo: storeLogoRule(messages),
  });
}

export type CreateStoreValues = z.infer<ReturnType<typeof createStoreSchema>>;
