import { z } from "zod";
import {
  storeDescriptionRule,
  storeLogoRule,
  storeNameRule,
  storePhotoRule,
  type CreateStoreSchemaMessages,
} from "@/app/lib/dashboard/createStoreSchema";

/*
  What Store settings lets a seller change: the name, the description, the
  photo and the logo, under the same rules as Create store. The address is not
  here because it can't change.
*/
export function vendorSettingsSchema(messages: CreateStoreSchemaMessages) {
  return z.object({
    name: storeNameRule(messages),
    description: storeDescriptionRule(messages),
    photo: storePhotoRule(messages),
    /** The seller took the saved photo away. */
    removePhoto: z.boolean(),
    logo: storeLogoRule(messages),
    /** The seller took the saved logo away. */
    removeLogo: z.boolean(),
  });
}

export type VendorSettingsValues = z.infer<ReturnType<typeof vendorSettingsSchema>>;
