import type { NextRequest } from "next/server";
import { answerWithStore } from "@/app/helpers/dashboard/answerWithStore";
import { readImageUpload } from "@/app/helpers/dashboard/readImageUpload";
import {
  bffBadRequest,
  bffInvalidField,
  bffWriteToken,
  readBffBody,
} from "@/app/helpers/global/bffResponse";
import { STORE_LOGO_MAX_BYTES, STORE_LOGO_MAX_MB } from "@/app/lib/dashboard/storeLogo";
import { storeTargetSchema } from "@/app/lib/dashboard/vendorStoreSchemas";

/** Laravel checks the picture and makes its sizes before it answers. */
const UPLOAD_TIMEOUT_MS = 20_000;

/** Seconds the host lets this route run: the browser's upload, then the wait for Laravel. */
export const maxDuration = 30;

export async function POST(request: NextRequest) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const upload = await readImageUpload(request, "logo", STORE_LOGO_MAX_BYTES);
  if (upload.kind === "tooLarge") {
    return bffInvalidField("logo", `The logo must not be larger than ${STORE_LOGO_MAX_MB} MB.`);
  }
  if (upload.kind === "unreadable") return bffBadRequest();

  const form = new FormData();
  form.set("logo", upload.file);
  form.set("store_id", String(upload.storeId));
  return answerWithStore(request, {
    method: "POST",
    path: "/api/vendor/store/logo",
    form,
    token,
    timeoutMs: UPLOAD_TIMEOUT_MS,
  });
}

export async function DELETE(request: NextRequest) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const body = await readBffBody(request, storeTargetSchema);
  if (!body) return bffBadRequest();

  return answerWithStore(request, { method: "DELETE", path: "/api/vendor/store/logo", body, token });
}
