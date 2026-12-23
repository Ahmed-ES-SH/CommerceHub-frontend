import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { answerWithStore, clearCatalogue, fromVisitor } from "@/app/helpers/dashboard/answerWithStore";
import {
  bffBadRequest,
  bffEmpty,
  bffFailure,
  bffWriteToken,
  readBffBody,
} from "@/app/helpers/global/bffResponse";
import { storeIdSchema, themeChoiceSchema } from "@/app/lib/dashboard/vendorStoreSchemas";
import { callLaravel } from "@/app/lib/global/laravelApi";

// Laravel checks the values and changes only the fields that are sent.
const storeChangesSchema = z.object({
  store_id: storeIdSchema,
  name: z.optional(z.string()),
  description: z.optional(z.string()),
  theme: z.optional(themeChoiceSchema),
});

/** The address the seller typed to confirm, which Laravel compares with the store's. */
const deleteStoreSchema = z.object({ slug: z.string() });

export async function PATCH(request: NextRequest) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const body = await readBffBody(request, storeChangesSchema);
  if (!body) return bffBadRequest();

  return answerWithStore(request, { method: "PATCH", path: "/api/vendor/store", body, token });
}

export async function DELETE(request: NextRequest) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const body = await readBffBody(request, deleteStoreSchema);
  if (!body) return bffBadRequest();

  const answer = await callLaravel(
    fromVisitor(request, { method: "DELETE", path: "/api/vendor/store", body, token }),
  );
  if (answer.kind !== "ok") return bffFailure(answer);
  clearCatalogue();
  return bffEmpty();
}
