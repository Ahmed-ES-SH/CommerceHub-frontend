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
import { VARIANT_ID_PATTERN } from "@/app/lib/website/variantId";

// Laravel checks the value; this only checks that it can be sent on.
const quantitySchema = z.object({ quantity: z.number() });

type CartItemRouteContext = { params: Promise<{ variantId: string }> };

/** Sets the quantity of one line; it doesn't add to it. */
export async function PUT(request: NextRequest, { params }: CartItemRouteContext) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const change = await readBffBody(request, quantitySchema);
  if (!change) return bffBadRequest();
  const { variantId } = await params;
  if (!VARIANT_ID_PATTERN.test(variantId)) return bffBadRequest();

  return answerWithCart(request, {
    method: "PUT",
    path: `/api/cart/items/${variantId}`,
    body: change,
    token,
  });
}

export async function DELETE(request: NextRequest, { params }: CartItemRouteContext) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const { variantId } = await params;
  if (!VARIANT_ID_PATTERN.test(variantId)) return bffBadRequest();

  return answerWithCart(request, {
    method: "DELETE",
    path: `/api/cart/items/${variantId}`,
    token,
  });
}
