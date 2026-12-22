import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import {
  bffBadRequest,
  readBffBody,
  refuseForeignRequest,
} from "@/app/helpers/global/bffResponse";
import { answerWithCart } from "@/app/helpers/website/answerWithCart";
import { cartLinesSchema } from "@/app/lib/website/cartSchemas";

const previewSchema = z.object({ items: cartLinesSchema });

/*
  Prices and checks a guest's lines without saving them. The token is never
  sent, even when there is one: the answer is about the lines, not a person.
*/
export async function POST(request: NextRequest) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const lines = await readBffBody(request, previewSchema);
  if (!lines) return bffBadRequest();

  return answerWithCart(request, { method: "POST", path: "/api/cart/preview", body: lines });
}
