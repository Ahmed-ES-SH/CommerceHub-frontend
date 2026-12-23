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
import { imageChangesSchema } from "@/app/lib/dashboard/vendorProductRequestSchemas";
import { apiVendorImageAnswerSchema } from "@/app/lib/dashboard/vendorProductSchemas";
import { storeTargetSchema } from "@/app/lib/dashboard/vendorStoreSchemas";

type ImageRouteContext = { params: Promise<{ productId: string; imageId: string }> };

export async function PATCH(request: NextRequest, { params }: ImageRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const ids = await readRecordIds(params);
  if (!ids) return bffNotFound();
  const body = await readBffBody(request, imageChangesSchema);
  if (!body) return bffBadRequest();

  return answerWithProductChange(
    request,
    {
      method: "PATCH",
      path: `/api/vendor/products/${ids.productId}/images/${ids.imageId}`,
      body,
      token,
    },
    apiVendorImageAnswerSchema,
  );
}

export async function DELETE(request: NextRequest, { params }: ImageRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const ids = await readRecordIds(params);
  if (!ids) return bffNotFound();
  const body = await readBffBody(request, storeTargetSchema);
  if (!body) return bffBadRequest();

  return answerWithProductRemoval(request, {
    method: "DELETE",
    path: `/api/vendor/products/${ids.productId}/images/${ids.imageId}`,
    body,
    token,
  });
}
