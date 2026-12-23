import type { BffFailure } from "@/app/helpers/global/sendToBff";

/* Why a store was not sent, as the page tells it apart. */

export type SendProblem =
  /** The site can't be reached. */
  | { kind: "offline" }
  | { kind: "failed" }
  /** Asked too often: the button stays off until `until`. */
  | { kind: "tooMany"; minutes: number; until: string }
  /** The logo itself was refused, so sending it again won't help. */
  | { kind: "image" };

/** The moment a wait of `seconds` that starts now ends. */
export function secondsFromNow(seconds: number): string {
  return new Date(Date.now() + seconds * 1000).toISOString();
}

export function sendProblemOf(failure: BffFailure): SendProblem {
  if (failure.kind === "tooMany") {
    const { seconds } = failure;
    return { kind: "tooMany", minutes: Math.ceil(seconds / 60), until: secondsFromNow(seconds) };
  }
  return { kind: failure.kind === "offline" ? "offline" : "failed" };
}
