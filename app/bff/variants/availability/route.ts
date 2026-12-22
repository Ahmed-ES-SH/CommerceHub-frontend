import { connection, type NextRequest } from "next/server";
import {
  bffBadRequest,
  bffFailure,
  bffJson,
  bffLocale,
} from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { toVariantAvailability } from "@/app/helpers/website/catalogMappers";
import { apiAvailabilityAnswerSchema } from "@/app/lib/website/catalogSchemas";
import { VARIANT_ID_PATTERN } from "@/app/lib/website/variantId";

const MAX_IDS = 50;

function readIds(raw: string | null): string[] | null {
  if (!raw) return null;
  const ids = [...new Set(raw.split(","))];
  if (ids.length > MAX_IDS) return null;
  return ids.every((id) => VARIANT_ID_PATTERN.test(id)) ? ids : null;
}

/** GET /bff/variants/availability?ids=1,2,3: live stock, never cached. */
export async function GET(request: NextRequest) {
  await connection();

  const ids = readIds(request.nextUrl.searchParams.get("ids"));
  if (!ids) return bffBadRequest();

  const query = new URLSearchParams({ ids: ids.join(",") });
  const answer = await callLaravel(
    {
      method: "GET",
      path: `/api/variants/availability?${query.toString()}`,
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
    },
    apiAvailabilityAnswerSchema,
  );
  if (answer.kind === "ok") {
    return bffJson({ data: answer.data.data.map(toVariantAvailability) });
  }
  if (answer.kind === "refused" && answer.status === 422) return bffBadRequest();
  return bffFailure(answer);
}
