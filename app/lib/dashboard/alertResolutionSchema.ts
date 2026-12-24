import * as z from "zod/mini";
import type { AlertResolution } from "@/app/lib/global/orderTypes";

/* The browser's check of what /bff answers when an alert is resolved. */
export const alertResolutionAnswerSchema: z.ZodMiniType<{ data: AlertResolution }> = z.object({
  data: z.object({
    state: z.enum(["open", "resolved"]),
    resolved_at: z.nullable(z.string()),
    resolved_by: z.nullable(z.string()),
    resolution_note: z.nullable(z.string()),
  }),
});
