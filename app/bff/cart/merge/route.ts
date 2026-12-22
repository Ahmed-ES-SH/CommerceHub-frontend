import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import {
  bffBadRequest,
  bffUnauthenticated,
  readBffBody,
  refuseForeignRequest,
} from "@/app/helpers/global/bffResponse";
import { answerWithCart } from "@/app/helpers/website/answerWithCart";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";
import { cartLinesSchema } from "@/app/lib/website/cartSchemas";

const mergeSchema = z.object({
  items: cartLinesSchema,
  // Laravel skips a merge it has already done, so a retry can't add the lines twice.
  merge_id: z.optional(z.string()),
});

/** Adds lines to the saved cart, on top of the quantities it already has. */
export async function POST(request: NextRequest) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const merge = await readBffBody(request, mergeSchema);
  if (!merge) return bffBadRequest();

  return answerWithCart(request, { method: "POST", path: "/api/cart/merge", body: merge, token });
}
