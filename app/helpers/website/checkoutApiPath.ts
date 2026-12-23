import { apiPathSegment } from "@/app/helpers/global/apiPathSegment";

/** Laravel's checkout address of one store, or null for a name that would change the path. */
export function checkoutApiPath(storeSlug: string): `/api/checkout/${string}` | null {
  const segment = apiPathSegment(storeSlug);
  return segment === null ? null : `/api/checkout/${segment}`;
}
