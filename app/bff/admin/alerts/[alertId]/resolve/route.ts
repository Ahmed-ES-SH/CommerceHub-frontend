import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { toOrderAlert } from "@/app/helpers/dashboard/adminOrderMappers";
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
import { apiAlertAnswerSchema } from "@/app/lib/dashboard/adminOrderSchemas";
import { callLaravel } from "@/app/lib/global/laravelApi";
import type { AlertResolution } from "@/app/lib/global/orderTypes";

// Laravel checks the note's length.
const resolutionSchema = z.object({ note: z.optional(z.string()) });

type AlertRouteContext = { params: Promise<{ alertId: string }> };

/** POST /bff/admin/alerts/{alertId}/resolve: marks an alert as dealt with. */
export async function POST(request: NextRequest, { params }: AlertRouteContext) {
  const token = bffWriteToken(request);
  if (typeof token !== "string") return token;
  const alertId = recordId((await params).alertId);
  if (alertId === null) return bffNotFound();
  const body = await readBffBody(request, resolutionSchema);
  if (!body) return bffBadRequest();

  const answer = await callLaravel(
    fromVisitor(request, { method: "POST", path: `/api/admin/alerts/${alertId}/resolve`, body, token }),
    apiAlertAnswerSchema,
  );
  if (answer.kind !== "ok") return bffFailure(answer);

  const { state, resolved_at, resolved_by, resolution_note } = toOrderAlert(answer.data.data);
  const resolution: AlertResolution = { state, resolved_at, resolved_by, resolution_note };
  return bffJson({ data: resolution });
}
