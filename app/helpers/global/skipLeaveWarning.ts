/*
  Lets the next page load go ahead without the browser's "Leave site?"
  question (useUnsavedChanges asks it). Only for when the person of this page
  is no longer signed in: staying would keep their page on screen.
*/
export function skipLeaveWarning() {
  // A capturing listener runs before the one that asks, and stops it.
  window.addEventListener("beforeunload", (event) => event.stopImmediatePropagation(), { capture: true });
}
