import * as z from "zod/mini";
import { apiStoreCardSchema } from "@/app/lib/website/catalogSchemas";

/* What Laravel sends the unsubscribe page (contracts/public.md, Newsletter). */

/** GET /api/newsletter/unsubscribe. A deleted store is null, and so is the card of a closed one. */
export const apiUnsubscribePageSchema = z.object({
  data: z.object({
    email: z.string(),
    store: z.nullable(z.object({ name: z.string(), card: z.nullable(apiStoreCardSchema) })),
  }),
});

export type ApiUnsubscribeStore = z.infer<typeof apiUnsubscribePageSchema>["data"]["store"];

/** POST /api/newsletter/unsubscribe. */
export const apiUnsubscribedSchema = z.object({
  data: z.object({ status: z.literal("unsubscribed") }),
});
