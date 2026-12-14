/*
  The state of one failed load (build notes 15). The shopper presses "Try
  again"; the page comes back with the same failure, and the error page says
  so.

  The flag belongs to that one failure. The error page forgets it when it
  goes, which is what a page that recovered does, and what a change of
  address does.
*/
let retryPending = false;

/** The shopper pressed "Try again": the next error page knows the retry failed. */
export function noteErrorRetry(): void {
  retryPending = true;
}

/** True for the error page that follows a failed retry. */
export function errorRetryPending(): boolean {
  return retryPending;
}

/** The failure the error page belonged to is over. */
export function forgetErrorRetry(): void {
  retryPending = false;
}
