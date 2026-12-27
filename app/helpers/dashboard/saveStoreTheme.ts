import { storeLookOf, type StoreLook } from "@/app/helpers/dashboard/storeLook";
import { updateStore } from "@/app/helpers/dashboard/storeRequests";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

/*
  Saving the store's look, which is public at once (build notes 19). Only the
  chosen color and the typeface are sent; the other colors are worked out from
  them.
*/

export type StoreThemeProblem =
  /** Suspended since the page was drawn. */
  | { kind: "notWritable" }
  /** No usable answer: it may or may not have been saved. */
  | { kind: "lost" }
  | { kind: "tooMany"; minutes: number }
  /** Laravel would not take the color or the typeface. */
  | { kind: "refused" }
  | { kind: "failed" };

export type StoreThemeOutcome =
  /** `look` is what Laravel holds now. */
  | { kind: "saved"; look: StoreLook }
  /** No store any more: another tab deleted it. */
  | { kind: "gone" }
  /** The page is older than the store: that one was deleted and another opened. */
  | { kind: "stale" }
  | StoreThemeProblem;

export async function saveStoreTheme(
  storeId: number,
  look: StoreLook,
  locale: Locale,
): Promise<StoreThemeOutcome> {
  const theme = { primary_color: look.color, font: look.face };
  const answer = await updateStore(storeId, { theme }, locale);
  if (answer.kind === "ok") return { kind: "saved", look: storeLookOf(answer.store) };
  if (answer.kind === "failed") {
    const { failure } = answer;
    if (failure.kind !== "tooMany") return { kind: "lost" };
    return { kind: "tooMany", minutes: Math.ceil(failure.seconds / 60) };
  }
  if (answer.code === "STORE_NOT_WRITABLE") return { kind: "notWritable" };
  if (answer.code === "STORE_CHANGED") return { kind: "stale" };
  if (answer.code === "FORBIDDEN") return { kind: "gone" };
  return { kind: answer.status === 422 ? "refused" : "failed" };
}

/** The words of the bar for a save that did not go through. */
export function storeThemeProblemMessage(
  problem: StoreThemeProblem,
  texts: { bar: Messages["storeTheme"]["bar"]; retry: Messages["createStore"]["actions"] },
  locale: Locale,
): string {
  const { bar, retry } = texts;
  switch (problem.kind) {
    case "notWritable":
      return bar.suspended;
    case "lost":
      return bar.lost;
    case "refused":
      return bar.refused;
    case "tooMany":
      return `${bar.failed} ${formatPlural(retry.retryWait, problem.minutes, locale)}`;
    case "failed":
      return `${bar.failed} ${retry.retry}`;
  }
}
