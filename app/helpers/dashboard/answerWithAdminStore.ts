import "server-only";
import type { NextRequest, NextResponse } from "next/server";
import type * as z from "zod/mini";
import { adminStoreId } from "@/app/helpers/dashboard/adminStoreId";
import { toAdminStoreDetails } from "@/app/helpers/dashboard/adminStoreMappers";
import { clearCatalogue, fromVisitor } from "@/app/helpers/dashboard/answerWithStore";
import type { AdminStoreAction } from "@/app/helpers/dashboard/changeAdminStoreStatus";
import {
  bffBadRequest,
  bffFailure,
  bffJson,
  bffNotFound,
  bffWriteToken,
  readBffBody,
} from "@/app/helpers/global/bffResponse";
import { apiAdminStoreDetailsAnswerSchema } from "@/app/lib/dashboard/adminStoreSchemas";
import { callLaravel } from "@/app/lib/global/laravelApi";

/*
  What the /bff handlers of the admin's four store decisions share.
*/

export type AdminStoreRouteContext = { params: Promise<{ storeId: string }> };

type DecisionOptions = {
  action: AdminStoreAction;
  /** What the browser sends with the decision; left out when it sends nothing. */
  bodySchema?: z.ZodMiniType<Record<string, unknown>>;
  changesPublicPages: boolean;
};

/** Sends one decision about a store to Laravel and answers with the store as it now is. */
export async function answerWithAdminStore(
  request: NextRequest,
  { params }: AdminStoreRouteContext,
  { action, bodySchema, changesPublicPages }: DecisionOptions,
): Promise<NextResponse> {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const storeId = adminStoreId((await params).storeId);
  if (storeId === null) return bffNotFound();
  const body = bodySchema ? await readBffBody(request, bodySchema) : undefined;
  if (body === null) return bffBadRequest();

  const answer = await callLaravel(
    fromVisitor(request, { method: "POST", path: `/api/admin/stores/${storeId}/${action}`, body, token }),
    apiAdminStoreDetailsAnswerSchema,
  );
  if (answer.kind !== "ok") return bffFailure(answer);
  if (changesPublicPages) clearCatalogue();
  return bffJson({ data: toAdminStoreDetails(answer.data.data) });
}
