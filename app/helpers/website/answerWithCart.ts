import "server-only";
import type { NextRequest, NextResponse } from "next/server";
import { bffFailure, bffJson, bffLocale } from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { toCart } from "@/app/helpers/website/cartMappers";
import { callLaravel, type LaravelRequest } from "@/app/lib/global/laravelApi";
import { apiCartAnswerSchema } from "@/app/lib/website/cartSchemas";

type CartCall = Pick<LaravelRequest, "method" | "path" | "body" | "token">;

/** Sends one cart request to Laravel and answers with the cart that comes back. */
export async function answerWithCart(request: NextRequest, call: CartCall): Promise<NextResponse> {
  const answer = await callLaravel(
    { ...call, locale: bffLocale(request), clientIp: clientIp(request.headers) },
    apiCartAnswerSchema,
  );
  return answer.kind === "ok" ? bffJson({ data: toCart(answer.data.data) }) : bffFailure(answer);
}
