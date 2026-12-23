import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { answerWithAdminStore, type AdminStoreRouteContext } from "@/app/helpers/dashboard/answerWithAdminStore";

// Laravel checks the reason, and compares `updated_at` with the store's.
const rejectionSchema = z.object({ reason: z.string(), updated_at: z.string() });

/** POST /bff/admin/stores/{storeId}/reject: sends a waiting store back to its seller. */
export function POST(request: NextRequest, context: AdminStoreRouteContext) {
  // Neither a waiting nor a rejected store is public, so no page changes.
  return answerWithAdminStore(request, context, {
    action: "reject",
    bodySchema: rejectionSchema,
    changesPublicPages: false,
  });
}
