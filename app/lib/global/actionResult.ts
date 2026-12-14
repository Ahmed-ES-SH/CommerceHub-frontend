/**
 * The API's answer shape (contracts/ui-data.md): the data, or the code that
 * explains it. Every helper that changes something answers this way, so a
 * component reads one shape whichever helper it called.
 */
export type ActionResult<T, Code extends string> =
  | { ok: true; data: T }
  | { ok: false; code: Code };
