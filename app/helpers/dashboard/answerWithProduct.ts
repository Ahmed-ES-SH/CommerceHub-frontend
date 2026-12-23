import "server-only";
import type { NextRequest, NextResponse } from "next/server";
import type * as z from "zod/mini";
import { clearCatalogue, fromVisitor } from "@/app/helpers/dashboard/answerWithStore";
import { bffEmpty, bffFailure, bffJson } from "@/app/helpers/global/bffResponse";
import { recordId } from "@/app/helpers/global/recordId";
import { callLaravel, type LaravelRequest } from "@/app/lib/global/laravelApi";

/*
  What the handlers that change the seller's products share. Every change that
  goes through shows on the public pages, so they read the catalogue again.
*/

/** The record ids of a route's address, or null when one of them can name no record. */
export async function readRecordIds<Key extends string>(
  params: Promise<Record<Key, string>>,
): Promise<Record<Key, number> | null> {
  const ids = Object.entries<string>(await params).map(
    ([key, value]) => [key, recordId(value)] as const,
  );
  if (ids.some(([, id]) => id === null)) return null;
  return Object.fromEntries(ids) as Record<Key, number>;
}

/** Sends one change to Laravel and answers with what comes back, checked by `schema`. */
export async function answerWithProductChange<T>(
  request: NextRequest,
  call: LaravelRequest,
  schema: z.ZodMiniType<T>,
  status = 200,
): Promise<NextResponse> {
  const answer = await callLaravel(fromVisitor(request, call), schema);
  if (answer.kind !== "ok") return bffFailure(answer);
  clearCatalogue();
  return bffJson(answer.data, status);
}

/** Sends one removal to Laravel, which answers with nothing. */
export async function answerWithProductRemoval(
  request: NextRequest,
  call: LaravelRequest,
): Promise<NextResponse> {
  const answer = await callLaravel(fromVisitor(request, call));
  if (answer.kind !== "ok") return bffFailure(answer);
  clearCatalogue();
  return bffEmpty();
}
