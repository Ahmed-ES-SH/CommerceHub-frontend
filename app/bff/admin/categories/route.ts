import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { clearCatalogue } from "@/app/helpers/dashboard/answerWithStore";
import {
  bffBadRequest,
  bffFailure,
  bffJson,
  bffLocale,
  bffUnauthenticated,
  readBffBody,
  refuseForeignRequest,
} from "@/app/helpers/global/bffResponse";
import { clientIp } from "@/app/helpers/global/clientIp";
import { CATEGORIES_TAG } from "@/app/lib/global/cacheTags";
import { callLaravel } from "@/app/lib/global/laravelApi";
import { SESSION_COOKIE } from "@/app/lib/global/sessionCookie";

// Laravel checks the values; this only checks that they can be sent on.
const createCategorySchema = z.object({
  name: z.string(),
  name_ar: z.string(),
  slug: z.string(),
  parent_id: z.nullable(z.number()),
});

const savedCategorySchema = z.object({
  data: z.object({
    id: z.number(),
    slug: z.string(),
  }),
});

export async function POST(request: NextRequest) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const body = await readBffBody(request, createCategorySchema);
  if (!body) return bffBadRequest();

  const answer = await callLaravel(
    {
      method: "POST",
      path: "/api/admin/categories",
      body,
      token,
      locale: bffLocale(request),
      clientIp: clientIp(request.headers),
    },
    savedCategorySchema,
  );
  if (answer.kind !== "ok") return bffFailure(answer);
  revalidateTag(CATEGORIES_TAG, { expire: 0 });
  // Store pages carry the categories' names too.
  clearCatalogue();
  return bffJson(answer.data, 201);
}
