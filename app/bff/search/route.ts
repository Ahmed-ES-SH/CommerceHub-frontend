import { connection, type NextRequest } from "next/server";
import {
  bffBadRequest,
  bffFailure,
  bffJson,
  bffLocale,
} from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { countCharacters } from "@/app/helpers/global/countCharacters";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { toProductCard } from "@/app/helpers/website/catalogMappers";
import { apiSearchSchema } from "@/app/lib/website/catalogSchemas";
import { SEARCH_MAX_LENGTH, SEARCH_MIN_LENGTH } from "@/app/lib/website/searchConstants";

function readPage(raw: string | null): number | null {
  if (raw === null || raw === "") return 1;
  if (!/^[1-9]\d*$/.test(raw)) return null;
  const page = Number(raw);
  return Number.isSafeInteger(page) ? page : null;
}

/** GET /bff/search?q=&page=: product cards across the public catalogue. */
export async function GET(request: NextRequest) {
  await connection();

  const params = request.nextUrl.searchParams;
  const q = params.get("q")?.trim() ?? "";
  const length = countCharacters(q);
  if (length < SEARCH_MIN_LENGTH || length > SEARCH_MAX_LENGTH) return bffBadRequest();
  const page = readPage(params.get("page"));
  if (page === null) return bffBadRequest();

  const query = new URLSearchParams({ q, page: String(page) });
  const answer = await callLaravel(
    {
      method: "GET",
      path: `/api/search?${query.toString()}`,
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
    },
    apiSearchSchema,
  );
  if (answer.kind === "ok") {
    return bffJson({
      data: answer.data.data.map(toProductCard),
      meta: answer.data.meta,
    });
  }
  if (answer.kind === "refused" && answer.status === 422) return bffBadRequest();
  return bffFailure(answer);
}
