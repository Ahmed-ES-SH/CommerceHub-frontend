/*
  Remembers that this browser exported the list before. The advice to export
  a new file before each newsletter (build notes 21) matters most on a later
  visit, when the old file is out of date.
*/
const STORAGE_KEY = "commercehub.subscribersExported.v1";

export function rememberSubscribersExported(): void {
  try {
    localStorage.setItem(STORAGE_KEY, "yes");
  } catch {
    // Storage is blocked: the advice still shows until the seller leaves the page.
  }
}

export function wereSubscribersExported(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}
