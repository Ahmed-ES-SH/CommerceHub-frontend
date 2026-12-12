import type { CSSProperties } from "react";
import { storeFaces, storeTypeFactors, type StoreFaceId, type StoreTypeRole } from "@/app/lib/global/storeFaces";

/**
 * A store name that changes role at a breakpoint (a vertical name that
 * becomes a phone strip, a directory name that tightens below 560px).
 * Sets --name-lg and --name-sm; pair it with
 * `text-(length:--name-lg) max-md:text-(length:--name-sm)` (or max-sm:).
 */
export function storeNameSizes(face: StoreFaceId, large: StoreTypeRole, small: StoreTypeRole): CSSProperties {
  const base = storeFaces[face].baseSize;
  return {
    fontSize: undefined,
    "--name-lg": `${(base * storeTypeFactors[large]).toFixed(3)}rem`,
    "--name-sm": `${(base * storeTypeFactors[small]).toFixed(3)}rem`,
  } as CSSProperties;
}
