import { sendToBff } from "@/app/helpers/global/sendToBff";
import type { Locale } from "@/app/lib/global/locales";
import type { UnsubscribeLinkValues } from "@/app/lib/website/unsubscribe";

export type UnsubscribeAnswer =
  | { kind: "done" }
  | { kind: "wrongLink" }
  | { kind: "tooMany"; seconds: number }
  /** No usable answer: it may have worked all the same. */
  | { kind: "unconfirmed" };

// Longer than /bff waits for the API, and still an end when the connection is lost.
const TIMEOUT_MS = 15_000;

/* Takes the link's address off the store's list. An unknown address answers done just the same. */
export async function sendUnsubscribe(
  request: UnsubscribeLinkValues,
  locale: Locale,
): Promise<UnsubscribeAnswer> {
  const answer = await sendToBff({
    path: "/bff/newsletter/unsubscribe",
    body: request,
    locale,
    timeoutMs: TIMEOUT_MS,
  });
  if (answer.kind === "ok") return { kind: "done" };
  if (answer.kind === "refused") {
    const isWrongLink = answer.status === 403 && answer.code === "FORBIDDEN";
    return { kind: isWrongLink ? "wrongLink" : "unconfirmed" };
  }
  if (answer.failure.kind === "tooMany") return { kind: "tooMany", seconds: answer.failure.seconds };
  return { kind: "unconfirmed" };
}
