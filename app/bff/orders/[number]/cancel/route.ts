import type { NextRequest } from "next/server";
import { bffWriteToken } from "@/app/helpers/global/bffResponse";
import { answerWithOrderState } from "@/app/helpers/website/answerWithOrderState";

type OrderRouteContext = { params: Promise<{ number: string }> };

/** POST /bff/orders/{number}/cancel: cancels a paid order that isn't started, for a full refund. */
export async function POST(request: NextRequest, { params }: OrderRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const { number } = await params;

  return answerWithOrderState(request, number, { method: "POST", action: "cancel", token });
}
