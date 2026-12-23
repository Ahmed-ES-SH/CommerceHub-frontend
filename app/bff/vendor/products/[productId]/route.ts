import type { NextRequest } from "next/server";
import {
  answerWithProductChange,
  answerWithProductRemoval,
  readRecordIds,
} from "@/app/helpers/dashboard/answerWithProduct";
import {
  bffBadRequest,
  bffNotFound,
  bffWriteToken,
  readBffBody,
} from "@/app/helpers/global/bffResponse";
import { productChangesSchema } from "@/app/lib/dashboard/vendorProductRequestSchemas";
import { apiVendorProductAnswerSchema } from "@/app/lib/dashboard/vendorProductSchemas";
import { storeTargetSchema } from "@/app/lib/dashboard/vendorStoreSchemas";

type ProductRouteContext = { params: Promise<{ productId: string }> };

export async function PATCH(request: NextRequest, { params }: ProductRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const ids = await readRecordIds(params);
  if (!ids) return bffNotFound();
  const body = await readBffBody(request, productChangesSchema);
  if (!body) return bffBadRequest();

  return answerWithProductChange(
    request,
    { method: "PATCH", path: `/api/vendor/products/${ids.productId}`, body, token },
    apiVendorProductAnswerSchema,
  );
}

export async function DELETE(request: NextRequest, { params }: ProductRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const ids = await readRecordIds(params);
  if (!ids) return bffNotFound();
  const body = await readBffBody(request, storeTargetSchema);
  if (!body) return bffBadRequest();

  return answerWithProductRemoval(request, {
    method: "DELETE",
    path: `/api/vendor/products/${ids.productId}`,
    body,
    token,
  });
}
