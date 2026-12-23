import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { answerWithStore } from "@/app/helpers/dashboard/answerWithStore";
import { bffBadRequest, bffWriteToken, readBffBody } from "@/app/helpers/global/bffResponse";
import { themeChoiceSchema } from "@/app/lib/dashboard/vendorStoreSchemas";

// Laravel checks the values; this only checks that they can be sent on.
const newStoreSchema = z.object({
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  theme: z.optional(themeChoiceSchema),
});

/** POST /bff/stores: opens the store of the signed-in person and sends it for review. */
export async function POST(request: NextRequest) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const body = await readBffBody(request, newStoreSchema);
  if (!body) return bffBadRequest();

  return answerWithStore(request, { method: "POST", path: "/api/stores", body, token }, { status: 201 });
}
