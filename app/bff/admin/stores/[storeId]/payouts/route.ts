import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { fromVisitor } from "@/app/helpers/dashboard/answerWithStore";
import {
  bffBadRequest,
  bffFailure,
  bffJson,
  bffNotFound,
  bffWriteToken,
  readBffBody,
} from "@/app/helpers/global/bffResponse";
import { recordId } from "@/app/helpers/global/recordId";
import { apiRecordedPayoutAnswerSchema } from "@/app/lib/dashboard/adminPayoutAnswerSchemas";
import { callLaravel } from "@/app/lib/global/laravelApi";

// Laravel checks the amounts and the lengths.
const payoutRequestSchema = z.object({
  amount_cents: z.int(),
  paid_out_cents_seen: z.int(),
  reference: z.optional(z.string()),
  note: z.optional(z.string()),
});

type PayoutRouteContext = { params: Promise<{ storeId: string }> };

/** POST /bff/admin/stores/{storeId}/payouts: records money paid to a store. */
export async function POST(request: NextRequest, { params }: PayoutRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const storeId = recordId((await params).storeId);
  if (storeId === null) return bffNotFound();
  const body = await readBffBody(request, payoutRequestSchema);
  if (!body) return bffBadRequest();

  const answer = await callLaravel(
    fromVisitor(request, { method: "POST", path: `/api/admin/stores/${storeId}/payouts`, body, token }),
    apiRecordedPayoutAnswerSchema,
  );
  // A refusal keeps Laravel's `details`: the store's money as it is now.
  if (answer.kind !== "ok") return bffFailure(answer);
  return bffJson({ data: { id: String(answer.data.data.id) } }, 201);
}
