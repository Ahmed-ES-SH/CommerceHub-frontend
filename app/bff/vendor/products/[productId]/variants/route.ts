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
import { newVariantSchema } from "@/app/lib/dashboard/vendorProductRequestSchemas";
import { apiVendorVariantAnswerSchema } from "@/app/lib/dashboard/vendorProductSchemas";

type VariantsRouteContext = { params: Promise<{ productId: string }> };

export async function POST(request: NextRequest, { params }: VariantsRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const ids = await readRecordIds(params);
  if (!ids) return bffNotFound();
  const body = await readBffBody(request, newVariantSchema);
  if (!body) return bffBadRequest();

  return answerWithProductChange(
    request,
    { method: "POST", path: `/api/vendor/products/${ids.productId}/variants`, body, token },
    apiVendorVariantAnswerSchema,
    { status: 201 },
  );
}
