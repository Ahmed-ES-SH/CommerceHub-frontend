import { connection, type NextRequest } from "next/server";
import {
  bffFailure,
  bffJson,
  bffLocale,
  bffNotFound,
  bffUnauthenticated,
} from "@/app/helpers/global/bffResponse";
import { apiPathSegment } from "@/app/helpers/global/apiPathSegment";
import { clientIp } from "@/app/helpers/global/clientIp";
import { apiSlugCheckAnswerSchema } from "@/app/lib/dashboard/vendorStoreSchemas";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

type SlugRouteContext = { params: Promise<{ slug: string }> };

/** GET /bff/store-slugs/{slug}: whether a web address is free. */
export async function GET(request: NextRequest, { params }: SlugRouteContext) {
  // Never prepared at build time: the answer belongs to one visitor.
  await connection();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const slug = apiPathSegment((await params).slug);
  if (slug === null) return bffNotFound();

  const answer = await callLaravel(
    {
      method: "GET",
      path: `/api/store-slugs/${slug}`,
      token,
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
    },
    apiSlugCheckAnswerSchema,
  );
  return answer.kind === "ok" ? bffJson(answer.data) : bffFailure(answer);
}
