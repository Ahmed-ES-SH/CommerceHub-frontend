import "server-only";
import { revalidateTag } from "next/cache";
import type { NextRequest, NextResponse } from "next/server";
import { bffFailure, bffJson, bffLocale } from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { apiVendorStoreAnswerSchema } from "@/app/lib/dashboard/vendorStoreSchemas";
import { CATALOGUE_TAG } from "@/app/lib/global/cacheTags";
import { callLaravel, type LaravelRequest } from "@/app/lib/global/laravelApi";

/*
  What the handlers that open and change the seller's store share. The admin's
  decisions (answerWithAdminStore.ts) also use the first two functions.
*/

/** The request for Laravel, with this visitor's language and address. */
export function fromVisitor(request: NextRequest, call: LaravelRequest): LaravelRequest {
  return { ...call, locale: bffLocale(request), clientIp: clientIp(request.headers) };
}

/**
 * Marks the public pages stale, the whole catalogue (plan 05, D6). The old page
 * shows once more while the new one is made, so a built page survives an API
 * outage (plan 16, D6).
 */
export function clearCatalogue() {
  revalidateTag(CATALOGUE_TAG, "max");
}

type StoreAnswerOptions = {
  status?: number;
  changesPublicPages?: boolean;
};

/** Sends one change of the store to Laravel and answers with the store that comes back. */
export async function answerWithStore(
  request: NextRequest,
  call: LaravelRequest,
  { status = 200, changesPublicPages = true }: StoreAnswerOptions = {},
): Promise<NextResponse> {
  const answer = await callLaravel(fromVisitor(request, call), apiVendorStoreAnswerSchema);
  if (answer.kind !== "ok") return bffFailure(answer);
  if (changesPublicPages) clearCatalogue();
  return bffJson(answer.data, status);
}
