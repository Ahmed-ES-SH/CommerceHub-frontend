/**
 * Whether a request ended without a usable answer: it never reached the server
 * (the browser throws a TypeError), or the answer wasn't JSON (a SyntaxError).
 * The page reports these as a failed save; any other error is a bug.
 */
export function isFailedRequest(error: unknown): boolean {
  return error instanceof TypeError || error instanceof SyntaxError;
}
