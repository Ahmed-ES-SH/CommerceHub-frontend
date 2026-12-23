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
import { stockChangeSchema } from "@/app/lib/dashboard/vendorProductRequestSchemas";
import { apiStockRowsAnswerSchema } from "@/app/lib/dashboard/vendorProductSchemas";

type StockRouteContext = { params: Promise<{ productId: string }> };

/** Changes the stock of several options, all of them or none (409 STOCK_CHANGED). */
export async function POST(request: NextRequest, { params }: StockRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const ids = await readRecordIds(params);
  if (!ids) return bffNotFound();
  const body = await readBffBody(request, stockChangeSchema);
  if (!body) return bffBadRequest();

  return answerWithProductChange(
    request,
    { method: "POST", path: `/api/vendor/products/${ids.productId}/stock-adjustments`, body, token },
    apiStockRowsAnswerSchema,
  );
}
