import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { answerWithAdminStore, type AdminStoreRouteContext } from "@/app/helpers/dashboard/answerWithAdminStore";

// Laravel checks the reason.
const suspensionSchema = z.object({ reason: z.string() });

/** POST /bff/admin/stores/{storeId}/suspend: closes an open store. */
export function POST(request: NextRequest, context: AdminStoreRouteContext) {
  return answerWithAdminStore(request, context, {
    action: "suspend",
    bodySchema: suspensionSchema,
    changesPublicPages: true,
  });
}
