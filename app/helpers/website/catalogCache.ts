import { cacheLife } from "next/cache";

/*
  A catalogue answer is cached for hours. A failed read is asked again soon:
  under 5 minutes of `expire`, pages that need the catalogue could not be
  prepared in advance.
*/
export function cacheCatalogue() {
  cacheLife("hours");
}

export function cacheCatalogueFailure() {
  cacheLife({ stale: 300, revalidate: 10, expire: 300 });
}
