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
import { optionRenamesSchema } from "@/app/lib/dashboard/vendorProductRequestSchemas";
import { apiVendorProductAnswerSchema } from "@/app/lib/dashboard/vendorProductSchemas";

type RenamesRouteContext = { params: Promise<{ productId: string }> };

/** Renames option names on every option of the product, all of them or none. */
export async function POST(request: NextRequest, { params }: RenamesRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const ids = await readRecordIds(params);
  if (!ids) return bffNotFound();
  const body = await readBffBody(request, optionRenamesSchema);
  if (!body) return bffBadRequest();

  return answerWithProductChange(
    request,
    { method: "POST", path: `/api/vendor/products/${ids.productId}/option-renames`, body, token },
    apiVendorProductAnswerSchema,
  );
}
