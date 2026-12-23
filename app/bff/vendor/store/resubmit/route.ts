import type { NextRequest } from "next/server";
import { answerWithStore } from "@/app/helpers/dashboard/answerWithStore";
import { bffBadRequest, bffWriteToken, readBffBody } from "@/app/helpers/global/bffResponse";
import { storeTargetSchema } from "@/app/lib/dashboard/vendorStoreSchemas";

/** POST /bff/vendor/store/resubmit: sends a rejected store for review again. */
export async function POST(request: NextRequest) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const body = await readBffBody(request, storeTargetSchema);
  if (!body) return bffBadRequest();

  // A store that waits for review isn't public, so no page changes.
  return answerWithStore(
    request,
    { method: "POST", path: "/api/vendor/store/resubmit", body, token },
    { changesPublicPages: false },
  );
}
