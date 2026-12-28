import type { NextRequest } from "next/server";
import { answerWithProductChange } from "@/app/helpers/dashboard/answerWithProduct";
import { bffBadRequest, bffWriteToken, readBffBody } from "@/app/helpers/global/bffResponse";
import { newProductSchema } from "@/app/lib/dashboard/vendorProductRequestSchemas";
import { apiVendorProductAnswerSchema } from "@/app/lib/dashboard/vendorProductSchemas";

export async function POST(request: NextRequest) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const body = await readBffBody(request, newProductSchema);
  if (!body) return bffBadRequest();

  return answerWithProductChange(
    request,
    { method: "POST", path: "/api/vendor/products", body, token },
    apiVendorProductAnswerSchema,
    { status: 201 },
  );
}
