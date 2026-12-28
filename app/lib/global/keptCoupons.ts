/*
  The coupon codes applied at checkout, kept in this tab for each person and
  store (plan 11, D4). A kept code counts only once a new quote applies it.
*/

const PREFIX = "commercehub.coupon.v1:";

/** How Laravel writes a code (contracts/customer.md). Anything else wasn't kept by this page. */
const CODE_PATTERN = /^[A-Z0-9_-]{3,40}$/;

/** What storage refused (blocked, or full): it lives as long as this document. */
const memory = new Map<string, string | null>();

function keyOf(userId: number, storeSlug: string): string {
  return `${PREFIX}${userId}:${storeSlug}`;
}

export function readKeptCoupon(userId: number, storeSlug: string): string | null {
  const key = keyOf(userId, storeSlug);
  try {
    const kept = memory.get(key);
    const code = kept === undefined ? sessionStorage.getItem(key) : kept;
    return code !== null && CODE_PATTERN.test(code) ? code : null;
  } catch {
    // Blocked, so nothing was ever kept there.
    return null;
  }
}

/** Null forgets the code. */
export function keepCoupon(userId: number, storeSlug: string, code: string | null) {
  const key = keyOf(userId, storeSlug);
  try {
    if (code === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, code);
    memory.delete(key);
  } catch {
    memory.set(key, code);
  }
}

/** After signing out, or when someone else signs in: null forgets every code. */
export function forgetCouponsExcept(userId: number | null) {
  const own = userId === null ? null : `${PREFIX}${userId}:`;
  const isForeign = (key: string) => key.startsWith(PREFIX) && !(own && key.startsWith(own));
  for (const key of memory.keys()) if (isForeign(key)) memory.delete(key);
  try {
    for (const key of Object.keys(sessionStorage).filter(isForeign)) sessionStorage.removeItem(key);
  } catch {
    // Blocked, so nothing was ever kept there.
  }
}
