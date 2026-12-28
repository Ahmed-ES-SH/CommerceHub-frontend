import "server-only";
import type { NextRequest, NextResponse } from "next/server";
import type * as z from "zod/mini";
import { fromVisitor } from "@/app/helpers/dashboard/answerWithStore";
import { bffEmpty, bffFailure, bffJson } from "@/app/helpers/global/bffResponse";
import { callLaravel, type LaravelRequest } from "@/app/lib/global/laravelApi";

/*
  What the handlers of the seller's coupons share. No public page shows a
  coupon, so the catalogue's cache stays.
*/

/**
 * Sends one request to Laravel and answers with what comes back, checked by
 * `schema`. A schema that takes undefined also lets an empty answer through.
 */
export async function answerWithCoupon<T>(
  request: NextRequest,
  call: LaravelRequest,
  schema: z.ZodMiniType<T>,
  status = 200,
): Promise<NextResponse> {
  const answer = await callLaravel(fromVisitor(request, call), schema);
  if (answer.kind !== "ok") return bffFailure(answer);
  return answer.data === undefined ? bffEmpty() : bffJson(answer.data, status);
}
