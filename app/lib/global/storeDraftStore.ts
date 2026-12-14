import { storeFaces, type StoreFaceId } from "@/app/lib/global/storeFaces";

/*
  The store a vendor is about to open (spec US2, scenario 1). The Create store
  page reads it, so the name, the color and the typeface chosen at
  registration are not lost between the two pages. Kept in localStorage, like
  the cart.
*/

export type StoreDraft = {
  name: string;
  color: string;
  face: StoreFaceId;
};

const STORAGE_KEY = "commercehub.store-draft.v1";

/* The draft is read once and kept until it is written or cleared, so the
   snapshot of the store does not change between renders. */
let cached: StoreDraft | null = null;
let loaded = false;
const listeners = new Set<() => void>();

function isStoreFaceId(value: unknown): value is StoreFaceId {
  return typeof value === "string" && value in storeFaces;
}

function readFromStorage(): StoreDraft | null {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!parsed || typeof parsed !== "object") return null;
    const draft = parsed as Record<string, unknown>;
    if (typeof draft.name !== "string" || typeof draft.color !== "string") return null;
    if (!isStoreFaceId(draft.face)) return null;
    return { name: draft.name, color: draft.color, face: draft.face };
  } catch {
    return null;
  }
}

function emit() {
  for (const listener of listeners) listener();
}

export function writeStoreDraft(draft: StoreDraft): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Private mode or a full quota: the draft is lost, the account is not.
  }
  cached = { ...draft };
  loaded = true;
  emit();
}

/** The draft has been sent; the next store starts from nothing. */
export function clearStoreDraft(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Private mode: the draft stays, and the next store starts from it again.
  }
  cached = null;
  loaded = true;
  emit();
}

export function readStoreDraft(): StoreDraft | null {
  if (!loaded) {
    cached = readFromStorage();
    loaded = true;
  }
  return cached;
}

/** Another tab changed the draft; the page reads it again. */
export function subscribeStoreDraft(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    loaded = false;
    emit();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}
