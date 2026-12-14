"use client";

import { useEffect, useState, useTransition, type ReactNode } from "react";
import ErrorPageLayout from "@/app/components/global/errors/ErrorPageLayout";
import ErrorPageLookingFor from "@/app/components/global/errors/ErrorPageLookingFor";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { errorRetryPending, forgetErrorRetry, noteErrorRetry } from "@/app/lib/global/errorRetry";
import { routes } from "@/app/lib/global/routes";

type GeneralErrorPageProps = {
  /** The technical error. It goes to the log, never to the screen. */
  error: unknown;
  /** Loads the page again. */
  retry: () => void;
  /** The street: the fronts and the one that didn't open. */
  street: ReactNode;
};

/** What the page is doing with the failure. */
type Phase = "idle" | "retrying" | "failed";

type PhaseState = {
  /** The development switch in the address. */
  scenario: string;
  /** The retry is running. */
  isPending: boolean;
  /** The shopper asked for a retry. */
  askedForRetry: boolean;
  /** The phase the page opened with. */
  openedWith: Phase;
};

/** The phase the page shows: the switch first, then the retry the shopper asked for. */
function phaseOf(state: PhaseState): Phase {
  if (state.scenario === "failed" || state.scenario === "retrying") return state.scenario;
  if (state.isPending) return "retrying";
  if (state.askedForRetry) return "failed";
  return state.openedWith;
}

/*
  The general error page (build notes 15): the same layout as Page not
  found, with a "Try again" pill in place of the search field, the empty
  space in the street turned into a front that never opened, and no featured
  products, because their data may be what failed. The technical message
  never reaches the screen; it goes to the log.

  The page belongs to one failure. "Try again" asks the boundary to load the
  page again; if the page comes back with the same failure, the page says so
  and the shopper may try again. When the page recovers, this page goes away
  and takes its state with it.
*/
export default function GeneralErrorPage({ error, retry, street }: GeneralErrorPageProps) {
  const locale = useLocale();
  const t = useTranslation("errorPages");
  const scenario = useMockScenario();
  const [isPending, startTransition] = useTransition();
  // The phase this page opened with: a retry that failed comes back as a
  // new page, and only the flag tells it so.
  const [openedWith] = useState<Phase>(() => (errorRetryPending() ? "failed" : "idle"));
  const [askedForRetry, setAskedForRetry] = useState(false);

  useEffect(() => {
    console.error(error);
  }, [error]);

  // The retry resolved, so the failure it belonged to is over.
  useEffect(() => {
    if (isPending) return;
    forgetErrorRetry();
  }, [isPending]);

  // This page goes, so the failure it belonged to is over.
  useEffect(() => () => forgetErrorRetry(), []);

  const phase = phaseOf({ scenario, isPending, askedForRetry, openedWith });

  function tryAgain() {
    setAskedForRetry(true);
    noteErrorRetry();
    startTransition(() => retry());
  }

  return (
    <ErrorPageLayout
      heading={t.error.title}
      body={t.error.body}
      actions={
        <div aria-live="polite" className="flex flex-col items-start gap-3">
          <PillButton variant="accent" onClick={tryAgain} disabled={phase === "retrying"}>
            {phase === "retrying" ? t.error.retrying : t.error.retry}
          </PillButton>
          <PillLink
            href={routes.home(locale)}
            className="h-11 border-canvas-white text-canvas-white hover:bg-canvas-white hover:text-night-ink"
          >
            {t.error.home}
          </PillLink>
          {phase === "failed" && (
            <p className="max-w-[40ch] text-[0.95rem] text-awning-mist">{t.error.stillFailed}</p>
          )}
        </div>
      }
      street={street}
      lookingFor={
        <ErrorPageLookingFor
          locale={locale}
          title={t.lookingFor.title}
          order={{ title: t.lookingFor.orderTitle, body: t.lookingFor.orderBody }}
          cart={{ title: t.lookingFor.cartTitle, body: t.lookingFor.cartBody, action: t.lookingFor.cartAction }}
        />
      }
    />
  );
}
