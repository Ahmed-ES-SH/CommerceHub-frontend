import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import * as z from "zod/mini";
import {
  bffBadRequest,
  bffJson,
  bffUnauthenticated,
  readBffBody,
} from "@/app/helpers/global/bffResponse";
import { CATALOGUE_TAG } from "@/app/lib/global/cacheTags";
import { revalidateSecret, ServerConfigError } from "@/app/lib/global/serverEnv";

/*
  Laravel's queue asks here for fresh public pages (FR-016). No browser calls
  it, and the caller proves who it is with a shared secret.
*/

const SCHEME = "Bearer ";
const MAX_TAGS = 50;
/** The tags the contract names (research R12). */
const KNOWN_TAG = /^(?:(?:store|product):[1-9]\d*|featured|store-directory)$/;

const revalidateSchema = z.object({
  tags: z.array(z.string().check(z.regex(KNOWN_TAG))).check(z.minLength(1), z.maxLength(MAX_TAGS)),
});

/* Both sides are hashed first, so they are as long as each other and the comparison tells nothing. */
function digest(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

function holdsSecret(authorization: string | null): boolean {
  if (!authorization?.startsWith(SCHEME)) return false;
  const token = authorization.slice(SCHEME.length).trim();
  if (!token) return false;
  try {
    return timingSafeEqual(digest(token), digest(revalidateSecret()));
  } catch (error) {
    if (!(error instanceof ServerConfigError)) throw error;
    // Without a secret nobody is let in.
    console.error(`[revalidate] ${error.message}`);
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!holdsSecret(request.headers.get("authorization"))) return bffUnauthenticated();
  if (!(await readBffBody(request, revalidateSchema))) return bffBadRequest();

  // The catalogue is cached under one tag, so any accepted change clears all of it (plan 05, D6).
  // "max" marks it stale: the old page shows once more while the new one is made, so a built page
  // survives an API outage (plan 16, D6).
  revalidateTag(CATALOGUE_TAG, "max");
  return bffJson({ data: { revalidated: true } });
}
