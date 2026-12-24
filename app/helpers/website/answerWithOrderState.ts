import "server-only";
import type { NextRequest, NextResponse } from "next/server";
import { clearCatalogue } from "@/app/helpers/dashboard/answerWithStore";
import { bffFailure, bffJson, bffLocale, bffNotFound } from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { toOrderState } from "@/app/helpers/website/checkoutMappers";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { apiOrderStateAnswerSchema } from "@/app/lib/website/checkoutSchemas";
import { ORDER_NUMBER_PATTERN } from "@/app/lib/website/orderNumber";

type OrderCall = {
  method: "GET" | "POST";
  action: "status" | "abandon" | "cancel" | "fulfillment";
  token: string;
  /** Whose order it is, when it isn't the shopper's own. */
  area?: "vendor" | "admin";
  body?: Record<string, unknown>;
  /** When Laravel needs longer than usual. */
  timeoutMs?: number;
};

/** Sends one request about an order and answers with its number and statuses, and nothing about a person. */
export async function answerWithOrderState(
  request: NextRequest,
  orderNumber: string,
  { method, action, token, area, body, timeoutMs }: OrderCall,
): Promise<NextResponse> {
  if (!ORDER_NUMBER_PATTERN.test(orderNumber)) return bffNotFound();

  const orders = area ? (`/api/${area}/orders` as const) : "/api/orders";
  const answer = await callLaravel(
    {
      method,
      path: `${orders}/${orderNumber}/${action}`,
      body,
      token,
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
      timeoutMs,
    },
    apiOrderStateAnswerSchema,
  );
  if (answer.kind !== "ok") return bffFailure(answer);
  // A cancelled order's items are on sale again, so the public pages are read again.
  if (action === "cancel") clearCatalogue();
  return bffJson({ data: toOrderState(answer.data.data) });
}
