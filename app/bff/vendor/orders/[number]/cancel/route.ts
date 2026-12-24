import type { NextRequest } from "next/server";
import { bffWriteToken } from "@/app/helpers/global/bffResponse";
import { answerWithOrderState } from "@/app/helpers/website/answerWithOrderState";

type OrderRouteContext = { params: Promise<{ number: string }> };

/** POST /bff/vendor/orders/{number}/cancel: the seller cancels an order that isn't started. */
export async function POST(request: NextRequest, { params }: OrderRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const { number } = await params;

  return answerWithOrderState(request, number, {
    method: "POST",
    action: "cancel",
    area: "vendor",
    token,
  });
}
