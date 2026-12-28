import type { NextRequest } from "next/server";
import {
  answerWithProductChange,
  readRecordIds,
} from "@/app/helpers/dashboard/answerWithProduct";
import { readImageUpload } from "@/app/helpers/dashboard/readImageUpload";
import {
  bffBadRequest,
  bffInvalidField,
  bffNotFound,
  bffWriteToken,
} from "@/app/helpers/global/bffResponse";
import { PRODUCT_PHOTO_MAX_BYTES, PRODUCT_PHOTO_MAX_MB } from "@/app/lib/dashboard/productPhoto";
import { apiVendorImageAnswerSchema } from "@/app/lib/dashboard/vendorProductSchemas";

/** Laravel checks the picture and makes its sizes before it answers. */
const UPLOAD_TIMEOUT_MS = 20_000;

/** Seconds the host lets this route run: the browser's upload, then the wait for Laravel. */
export const maxDuration = 30;

type ImagesRouteContext = { params: Promise<{ productId: string }> };

export async function POST(request: NextRequest, { params }: ImagesRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const ids = await readRecordIds(params);
  if (!ids) return bffNotFound();
  const upload = await readImageUpload(request, "image", PRODUCT_PHOTO_MAX_BYTES);
  if (upload.kind === "tooLarge") {
    return bffInvalidField("image", `The photo must not be larger than ${PRODUCT_PHOTO_MAX_MB} MB.`);
  }
  if (upload.kind === "unreadable") return bffBadRequest();

  const form = new FormData();
  form.set("image", upload.file);
  form.set("store_id", String(upload.storeId));
  return answerWithProductChange(
    request,
    {
      method: "POST",
      path: `/api/vendor/products/${ids.productId}/images`,
      form,
      token,
      timeoutMs: UPLOAD_TIMEOUT_MS,
    },
    apiVendorImageAnswerSchema,
    { status: 201 },
  );
}
