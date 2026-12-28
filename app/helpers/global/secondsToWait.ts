/** What a 429 without Retry-After stands for. */
const DEFAULT_WAIT_S = 60;

/** The whole seconds that a 429's Retry-After header asks for. */
export function secondsToWait(retryAfter: string | null): number {
  const seconds = Number(retryAfter);
  return seconds > 0 ? Math.ceil(seconds) : DEFAULT_WAIT_S;
}
