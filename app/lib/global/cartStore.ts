/*
  The guest cart (DESIGN.md, Cart Bags): one group of lines per store, kept
  in localStorage and shared across tabs. Read it through useCart(); this
  module is the external store behind useSyncExternalStore.
*/

export type CartLine = { productSlug: string; variantId: string; qty: number };

export type CartAdjustment = {
  type: "quantity_reduced" | "removed_unavailable";
  productSlug: string;
  from: number;
  to: number;
};

/** Store slug → that store's lines, in the order the stores were added. */
export type CartState = Readonly<Record<string, readonly CartLine[]>>;

export const MAX_LINE_QTY = 10;

const STORAGE_KEY = "commercehub.cart.v1";
const EMPTY: CartState = Object.freeze({});

const clampQty = (qty: number) => Math.min(MAX_LINE_QTY, Math.max(0, Math.round(qty)));

function clampStoredLine(line: CartLine): CartLine {
  return { ...line, qty: clampQty(line.qty) };
}

let state: CartState | null = null;
const listeners = new Set<() => void>();

function isLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as Record<string, unknown>;
  return (
    typeof line.productSlug === "string" &&
    typeof line.variantId === "string" &&
    typeof line.qty === "number" &&
    line.qty > 0
  );
}

function read(): CartState {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    if (!parsed || typeof parsed !== "object") return EMPTY;
    const entries = Object.entries(parsed as Record<string, unknown>)
      .map(([slug, lines]) => [slug, Array.isArray(lines) ? lines.filter(isLine).map(clampStoredLine) : []] as const)
      .filter(([, lines]) => lines.length > 0);
    return Object.fromEntries(entries);
  } catch {
    return EMPTY;
  }
}

function emit() {
  for (const listener of listeners) listener();
}

export function subscribeCart(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    state = read();
    emit();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function getCartSnapshot(): CartState {
  state ??= read();
  return state;
}

/** The server never knows the guest cart: it renders empty, then hydrates. */
export function getServerCartSnapshot(): CartState {
  return EMPTY;
}

export function writeCart(update: (current: CartState) => CartState) {
  const next = update(getCartSnapshot());
  state = Object.fromEntries(Object.entries(next).filter(([, lines]) => lines.length > 0));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or a full quota: the cart still works for this tab.
  }
  emit();
}

export function replaceCart(next: CartState) {
  writeCart(() => next);
}

// ---------- pure updates ----------

export function withQty(
  cart: CartState,
  storeSlug: string,
  line: Omit<CartLine, "qty">,
  qty: (current: number) => number,
): CartState {
  const lines = cart[storeSlug] ?? [];
  const index = lines.findIndex((item) => item.variantId === line.variantId);
  const current = index === -1 ? 0 : lines[index].qty;
  const nextQty = clampQty(qty(current));
  const nextLines =
    index === -1
      ? [...lines, { ...line, qty: nextQty }]
      : lines.map((item, i) => (i === index ? { ...item, qty: nextQty } : item));
  return { ...cart, [storeSlug]: nextLines.filter((item) => item.qty > 0) };
}

export function withoutStore(cart: CartState, storeSlug: string): CartState {
  return Object.fromEntries(Object.entries(cart).filter(([slug]) => slug !== storeSlug));
}
