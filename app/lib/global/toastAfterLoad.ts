/*
  A toast for the page that opens next, when that page is a new document and
  the one that asks for the toast is gone: signing out. It is kept for this
  tab only and shown once (ToastProvider).
*/
const STORAGE_KEY = "commercehub.toast-after-load";

export function keepToastForNextPage(message: string) {
  try {
    sessionStorage.setItem(STORAGE_KEY, message);
  } catch {
    // Storage is blocked: the next page opens without the toast.
  }
}

/** The kept message, once; null when there is none. */
export function takeKeptToast(): string | null {
  try {
    const message = sessionStorage.getItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    return message;
  } catch {
    return null;
  }
}
