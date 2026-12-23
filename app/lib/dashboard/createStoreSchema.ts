import { z } from "zod";
import { STORE_LOGO_MAX_BYTES, STORE_LOGO_MAX_MB, STORE_LOGO_TYPES } from "@/app/lib/dashboard/storeLogo";

/*
  The shape of a store a seller sends (specs/001-remaining-screens/data-model.md,
  Store). One schema holds the name length, the address pattern, the
  description length and the logo's limits, so the form and the API agree.
*/

export const STORE_NAME_MAX = 20;
export const STORE_SLUG_MAX = 80;
export const STORE_DESCRIPTION_MAX = 2000;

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
  logoWrongType: (fileName: string) => string;
};

/*
  The rules of the name, the description and the logo. Create store and Store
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

/* The logo has its own field rule so its error appears as soon as the file is picked. */
export function storeLogoRule(messages: Pick<CreateStoreSchemaMessages, "imageTooLarge" | "logoWrongType">) {
  return z.custom<File | null>().superRefine((file, context) => {
    if (!file) return;
    if (!STORE_LOGO_TYPES.includes(file.type)) {
      context.addIssue({ code: "custom", message: messages.logoWrongType(file.name) });
      return;
    }
    if (file.size > STORE_LOGO_MAX_BYTES) {
      context.addIssue({ code: "custom", message: messages.imageTooLarge(file.name, STORE_LOGO_MAX_MB) });
    }
  });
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
    logo: storeLogoRule(messages),
    /** The seller took the saved logo of a rejected store away. */
    removeLogo: z.boolean(),
  });
}

export type CreateStoreValues = z.infer<ReturnType<typeof createStoreSchema>>;
