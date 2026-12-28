import type { NextRequest } from "next/server";
import {
  answerWithProductChange,
  readRecordIds,
} from "@/app/helpers/dashboard/answerWithProduct";
import {
  bffBadRequest,
  bffNotFound,
  bffWriteToken,
  readBffBody,
} from "@/app/helpers/global/bffResponse";
import { apiVendorProductAnswerSchema } from "@/app/lib/dashboard/vendorProductSchemas";
import { storeTargetSchema } from "@/app/lib/dashboard/vendorStoreSchemas";

type NominationRouteContext = { params: Promise<{ productId: string }> };

/** POST /bff/vendor/products/{productId}/featured-nomination: asks an admin to feature it. */
export async function POST(request: NextRequest, { params }: NominationRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const ids = await readRecordIds(params);
  if (!ids) return bffNotFound();
  const body = await readBffBody(request, storeTargetSchema);
  if (!body) return bffBadRequest();

  return answerWithProductChange(
    request,
    { method: "POST", path: `/api/vendor/products/${ids.productId}/featured-nomination`, body, token },
    apiVendorProductAnswerSchema,
    { changesPublicPages: false },
  );
}
