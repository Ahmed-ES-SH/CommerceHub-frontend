import type { NextRequest } from "next/server";
import { answerWithAdminStore, type AdminStoreRouteContext } from "@/app/helpers/dashboard/answerWithAdminStore";

/** POST /bff/admin/stores/{storeId}/reactivate: opens a suspended store again. */
export function POST(request: NextRequest, context: AdminStoreRouteContext) {
  return answerWithAdminStore(request, context, { action: "reactivate", changesPublicPages: true });
}
