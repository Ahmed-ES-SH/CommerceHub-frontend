import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import { clearCatalogue } from "@/app/helpers/dashboard/answerWithStore";
import {
  bffBadRequest,
  bffEmpty,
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
const updateCategorySchema = z.object({
  name: z.optional(z.string()),
  name_ar: z.optional(z.string()),
  parent_id: z.optional(z.nullable(z.number())),
  is_active: z.optional(z.boolean()),
});

const savedCategorySchema = z.object({
  data: z.object({
    id: z.number(),
    slug: z.string(),
  }),
});

const CATEGORY_ID = /^\d+$/;

type CategoryRouteContext = { params: Promise<{ categoryId: string }> };

export async function PATCH(request: NextRequest, { params }: CategoryRouteContext) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const changes = await readBffBody(request, updateCategorySchema);
  if (!changes) return bffBadRequest();
  const { categoryId } = await params;
  if (!CATEGORY_ID.test(categoryId)) return bffBadRequest();

  const answer = await callLaravel(
    {
      method: "PATCH",
      path: `/api/admin/categories/${categoryId}`,
      body: changes,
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
  return bffJson(answer.data);
}

export async function DELETE(request: NextRequest, { params }: CategoryRouteContext) {
  const refused = refuseForeignRequest(request);
  if (refused) return refused;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return bffUnauthenticated();
  const { categoryId } = await params;
  if (!CATEGORY_ID.test(categoryId)) return bffBadRequest();

  const answer = await callLaravel({
    method: "DELETE",
    path: `/api/admin/categories/${categoryId}`,
    token,
    locale: bffLocale(request),
    clientIp: clientIp(request.headers),
  });
  if (answer.kind !== "ok") return bffFailure(answer);
  revalidateTag(CATEGORIES_TAG, { expire: 0 });
  // Store pages carry the categories' names too.
  clearCatalogue();
  return bffEmpty();
}
