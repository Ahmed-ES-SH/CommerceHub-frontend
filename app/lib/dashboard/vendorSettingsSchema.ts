import { z } from "zod";
import {
  storeDescriptionRule,
  storeLogoRule,
  storeNameRule,
  type CreateStoreSchemaMessages,
} from "@/app/lib/dashboard/createStoreSchema";

/*
  What Store settings lets a seller change: the name, the description and the
  logo, under the same rules as Create store. The address is not here because
  it can't change.
*/
export function vendorSettingsSchema(messages: CreateStoreSchemaMessages) {
  return z.object({
    name: storeNameRule(messages),
    description: storeDescriptionRule(messages),
    logo: storeLogoRule(messages),
    /** The seller took the logo away; the shop falls back to its initials. */
    removeLogo: z.boolean(),
  });
}

export type VendorSettingsValues = z.infer<ReturnType<typeof vendorSettingsSchema>>;
