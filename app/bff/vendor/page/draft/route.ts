import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { fromVisitor } from "@/app/helpers/dashboard/answerWithStore";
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

// Laravel checks the sections; this only checks that they can be sent on.
const draftSchema = z.object({
  store_id: storeIdSchema,
  draft_version_seen: z.number(),
  sections: z.array(z.unknown()),
});

/** PUT /bff/vendor/page/draft: saves the draft. Shoppers see no change, so no cache is cleared. */
export async function PUT(request: NextRequest) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const body = await readBffBody(request, draftSchema);
  if (!body) return bffBadRequest();

  const answer = await callLaravel(
    fromVisitor(request, { method: "PUT", path: "/api/vendor/page/draft", body, token }),
    apiSavedPageAnswerSchema,
  );
  return answer.kind === "ok" ? bffJson(answer.data) : bffFailure(answer);
}
