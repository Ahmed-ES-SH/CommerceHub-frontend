import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { bffBadRequest, bffWriteToken, readBffBody } from "@/app/helpers/global/bffResponse";
import { answerWithOrderState } from "@/app/helpers/website/answerWithOrderState";

// Laravel checks the step.
const stepSchema = z.object({ to: z.string() });

type OrderRouteContext = { params: Promise<{ number: string }> };

/** POST /bff/vendor/orders/{number}/fulfillment: moves the delivery one step on. */
export async function POST(request: NextRequest, { params }: OrderRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const body = await readBffBody(request, stepSchema);
  if (!body) return bffBadRequest();
  const { number } = await params;

  return answerWithOrderState(request, number, {
    method: "POST",
    action: "fulfillment",
    area: "vendor",
    body,
    token,
  });
}
