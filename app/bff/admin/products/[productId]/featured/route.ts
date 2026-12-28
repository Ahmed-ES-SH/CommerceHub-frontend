import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { clearCatalogue, fromVisitor } from "@/app/helpers/dashboard/answerWithStore";
import {
  bffBadRequest,
  bffFailure,
  bffJson,
  bffNotFound,
  bffWriteToken,
  readBffBody,
} from "@/app/helpers/global/bffResponse";
import { recordId } from "@/app/helpers/global/recordId";
import { apiAdminFeaturedDecisionSchema } from "@/app/lib/dashboard/adminFeaturedSchemas";
import {
  adminFeaturedDecisions,
  type AdminFeaturedDecisionAnswer,
} from "@/app/lib/dashboard/adminFeaturedTypes";
import { callLaravel } from "@/app/lib/global/laravelApi";

type FeaturedRouteContext = { params: Promise<{ productId: string }> };

const decisionSchema = z.object({ decision: z.enum(adminFeaturedDecisions) });

/** POST /bff/admin/products/{productId}/featured: approve, reject, feature or remove. */
export async function POST(request: NextRequest, { params }: FeaturedRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const productId = recordId((await params).productId);
  if (productId === null) return bffNotFound();
  const body = await readBffBody(request, decisionSchema);
  if (!body) return bffBadRequest();

  const answer = await callLaravel(
    fromVisitor(request, { method: "POST", path: `/api/admin/products/${productId}/featured`, body, token }),
    apiAdminFeaturedDecisionSchema,
  );
  if (answer.kind !== "ok") return bffFailure(answer);
  // A rejection changes no public page.
  if (body.decision !== "reject") clearCatalogue();
  const { id, featured_status } = answer.data.data;
  const saved: AdminFeaturedDecisionAnswer = { data: { id: String(id), featured_status } };
  return bffJson(saved);
}
