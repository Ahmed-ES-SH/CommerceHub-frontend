import "server-only";
import type { NextRequest, NextResponse } from "next/server";
import { bffFailure, bffJson, bffLocale, bffNotFound } from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { toOrderState } from "@/app/helpers/website/checkoutMappers";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { apiOrderStateAnswerSchema } from "@/app/lib/website/checkoutSchemas";
import { ORDER_NUMBER_PATTERN } from "@/app/lib/website/orderNumber";

type OrderCall = {
  method: "GET" | "POST";
  action: "status" | "abandon";
  token: string;
  /** When Laravel needs longer than usual. */
  timeoutMs?: number;
};

/** Sends one request about the shopper's order and answers with its number and statuses. */
export async function answerWithOrderState(
  request: NextRequest,
  orderNumber: string,
  { method, action, token, timeoutMs }: OrderCall,
): Promise<NextResponse> {
  if (!ORDER_NUMBER_PATTERN.test(orderNumber)) return bffNotFound();

  const answer = await callLaravel(
    {
      method,
      path: `/api/orders/${orderNumber}/${action}`,
      token,
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
      timeoutMs,
    },
    apiOrderStateAnswerSchema,
  );
  return answer.kind === "ok" ? bffJson({ data: toOrderState(answer.data.data) }) : bffFailure(answer);
}
