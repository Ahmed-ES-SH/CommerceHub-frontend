import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { clearCatalogue, fromVisitor } from "@/app/helpers/dashboard/answerWithStore";
import {
  bffBadRequest,
  bffFailure,
  bffJson,
  bffWriteToken,
  readBffBody,
} from "@/app/helpers/global/bffResponse";
import { apiSavedPageAnswerSchema } from "@/app/lib/dashboard/landingPageSchemas";
import { storeIdSchema } from "@/app/lib/dashboard/vendorStoreSchemas";
import { callLaravel } from "@/app/lib/global/laravelApi";

const publishSchema = z.object({
  store_id: storeIdSchema,
  draft_version_seen: z.number(),
});

/** POST /bff/vendor/page/publish: shoppers see the draft, so the public pages read it again. */
export async function POST(request: NextRequest) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const body = await readBffBody(request, publishSchema);
  if (!body) return bffBadRequest();

  const answer = await callLaravel(
    fromVisitor(request, { method: "POST", path: "/api/vendor/page/publish", body, token }),
    apiSavedPageAnswerSchema,
  );
  if (answer.kind !== "ok") return bffFailure(answer);
  clearCatalogue();
  return bffJson(answer.data);
}
