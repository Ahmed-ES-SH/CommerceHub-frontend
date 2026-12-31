import * as z from "zod/mini";
import { demoRoles } from "@/app/lib/global/demoAccounts";
import { locales } from "@/app/lib/global/locales";
import { storeStatuses } from "@/app/lib/global/orderTypes";

/*
  The signed-in person, as Laravel's MeResource sends it. This is the only
  place that knows the shape: the server checks Laravel's answer with it and
  the browser checks /bff/me. A field that is not listed here is dropped, so
  it never reaches the browser.
*/

const sessionStoreSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  status: z.enum(storeStatuses),
  can_sell: z.boolean(),
  rejection_reason: z.nullable(z.string()),
  // Optional: this schema checks every sign-in, and an older API doesn't send it.
  status_reason: z.optional(z.nullable(z.string())),
});

export const meSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string(),
  email_verified_at: z.nullable(z.string()),
  is_platform_admin: z.boolean(),
  is_demo: z.boolean(),
  demo_role: z.nullable(z.enum(demoRoles)),
  // The language of the account's emails. Optional for the same reason as status_reason.
  locale: z.optional(z.enum(locales)),
  store: z.nullable(sessionStoreSchema),
});

/** What /bff/me answers: the person, or nobody. */
export const sessionAnswerSchema = z.object({ data: z.nullable(meSchema) });

export type Me = z.infer<typeof meSchema>;

/** The store of the signed-in person. */
export type SessionStore = z.infer<typeof sessionStoreSchema>;
