import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { answerWithAdminStore, type AdminStoreRouteContext } from "@/app/helpers/dashboard/answerWithAdminStore";

// Laravel compares it with the store's, so nobody approves what they didn't read.
const approvalSchema = z.object({ updated_at: z.string() });

/** POST /bff/admin/stores/{storeId}/approve: opens a waiting store. */
export function POST(request: NextRequest, context: AdminStoreRouteContext) {
  return answerWithAdminStore(request, context, {
    action: "approve",
    bodySchema: approvalSchema,
    changesPublicPages: true,
  });
}
