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
import { variantChangesSchema } from "@/app/lib/dashboard/vendorProductRequestSchemas";
import { apiVendorVariantAnswerSchema } from "@/app/lib/dashboard/vendorProductSchemas";

type VariantRouteContext = { params: Promise<{ productId: string; variantId: string }> };

export async function PATCH(request: NextRequest, { params }: VariantRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const ids = await readRecordIds(params);
  if (!ids) return bffNotFound();
  const body = await readBffBody(request, variantChangesSchema);
  if (!body) return bffBadRequest();

  return answerWithProductChange(
    request,
    {
      method: "PATCH",
      path: `/api/vendor/products/${ids.productId}/variants/${ids.variantId}`,
      body,
      token,
    },
    apiVendorVariantAnswerSchema,
  );
}
