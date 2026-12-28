/*
  Lets code that loads a page anew or leaves it on purpose go ahead without the
  browser's "Leave site?" question (useUnsavedChanges asks it): what was typed
  there can't be kept, because the sign-in ended or changed, the store is gone
  or another one now, or the person asked for the newest version.
*/
let leavingOnPurpose = false;

/* A page that the browser brings back for its Back button asks again. */
function askAgainWhenRestored(event: PageTransitionEvent) {
  if (event.persisted) leavingOnPurpose = false;
}

/** Call right before the reload or the navigation. */
export function skipLeaveWarning() {
  leavingOnPurpose = true;
  window.addEventListener("pageshow", askAgainWhenRestored);
}

export function isLeavingOnPurpose() {
  return leavingOnPurpose;
}
