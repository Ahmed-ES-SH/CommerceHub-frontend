import type { LandingPageBarState } from "@/app/helpers/dashboard/landingPageBar";
import { landingPageProblemText } from "@/app/helpers/dashboard/landingPageProblems";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

/*
  The texts of the publish bar (build notes 19). The times are in the time
  zone of the seller's browser, so the caller passes the zone.
*/

export type LandingPageBarFacts = {
  /** Changes are on their way to the server. */
  saving: boolean;
  savedAt: string | null;
  publishedAt: string | null;
  /** Whether shoppers can visit the store; one that waits for approval is closed to them. */
  storeOpen: boolean;
};

type Clock = { locale: Locale; timeZone: string };

/** `short` is the one line of a phone, where there is no room for the detail. */
type LandingPageBarText = { title: string; short: string; detail: string };

function timeText(iso: string, { locale, timeZone }: Clock): string {
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    numberingSystem: "latn",
    timeZone,
  }).format(new Date(iso));
}

function dateText(iso: string, { locale, timeZone }: Clock, withYear: boolean): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: withYear ? "numeric" : undefined,
    numberingSystem: "latn",
    timeZone,
  }).format(new Date(iso));
}

/** The date a page was published, for the discard question. */
export function publishedDateText(iso: string, clock: Clock): string {
  return dateText(iso, clock, true);
}

function publishFailedDetail(
  { publishedAt, storeOpen }: LandingPageBarFacts,
  clock: Clock,
  t: Messages["landingPage"]["bar"],
): string {
  if (!storeOpen) return t.failedWaiting;
  if (!publishedAt) return t.failedNever;
  return formatMessage(t.failedBefore, { date: dateText(publishedAt, clock, false) });
}

export function landingPageBarText(
  state: LandingPageBarState,
  facts: LandingPageBarFacts,
  clock: Clock,
  messages: Pick<Messages["landingPage"], "bar" | "problems" | "types">,
): LandingPageBarText {
  const t = messages.bar;
  const { saving, savedAt, publishedAt, storeOpen } = facts;
  const same = (title: string, detail = "") => ({ title, short: title, detail });

  const savedLine = savedAt ? formatMessage(t.saved, { time: timeText(savedAt, clock) }) : "";
  const draftLine = saving ? t.saving : savedLine;
  const publishedDate = publishedAt ? dateText(publishedAt, clock, true) : null;

  switch (state.kind) {
    case "publishing":
      return same(t.publishing);
    case "problems":
      return same(
        formatPlural(t.problems, state.count, clock.locale),
        formatMessage(t.problem, {
          section: messages.types[state.section.type].name,
          problem: landingPageProblemText(messages.problems, state.problem, clock.locale),
        }),
      );
    case "refused":
      return same(
        t.notSaved,
        state.section
          ? formatMessage(t.refusedSection, { section: messages.types[state.section.type].name })
          : t.refusedPage,
      );
    case "draftNotSaved":
      return same(t.notSaved, t.notSavedBody);
    case "empty":
      return { title: publishedAt ? t.changed : t.never, short: t.empty, detail: t.empty };
    case "publishFailed":
      return same(t.failed, publishFailedDetail(facts, clock, t));
    case "neverPublished":
      return same(t.never, draftLine);
    case "changed": {
      const publishedLine = publishedDate && formatMessage(t.lastPublished, { date: publishedDate });
      return {
        title: t.changed,
        short: t.changedShort,
        detail: [draftLine, publishedLine].filter(Boolean).join(" "),
      };
    }
    case "published":
      return same(
        storeOpen ? t.published : t.publishedWaiting,
        publishedAt && publishedDate
          ? formatMessage(t.lastPublishedAt, {
              date: publishedDate,
              time: timeText(publishedAt, clock),
            })
          : "",
      );
  }
}
