"use client";

import { useState } from "react";
import { Check, CircleAlert, LoaderCircle, PencilLine, type LucideIcon } from "lucide-react";
import ConfirmDialog from "@/app/components/global/ConfirmDialog";
import PillButton from "@/app/components/global/PillButton";
import { canPublish, type LandingPageBarState } from "@/app/helpers/dashboard/landingPageBar";
import {
  landingPageBarText,
  publishedDateText,
  type LandingPageBarFacts,
} from "@/app/helpers/dashboard/landingPageBarText";
import { barTitleId, publishButtonId } from "@/app/helpers/dashboard/landingPageFocus";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useBrowserTimeZone } from "@/app/hooks/global/useBrowserTimeZone";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

const barIcons: Record<LandingPageBarState["kind"], LucideIcon> = {
  publishing: LoaderCircle,
  problems: CircleAlert,
  refused: CircleAlert,
  draftNotSaved: CircleAlert,
  publishFailed: CircleAlert,
  empty: PencilLine,
  neverPublished: PencilLine,
  changed: PencilLine,
  published: Check,
};

/*
  The publish bar (build notes 19): what shoppers see now, the way to throw
  the draft away, and the button that changes it. From xl it is one row at
  most 64px tall; on smaller screens it stays at the bottom, with the title
  on one line and the two buttons under it. Only the title is read out when
  it changes: the draft saves too often to announce every time.
*/
export default function LandingPageBar({
  state,
  facts,
  discardable,
  onPublish,
  onDiscard,
}: {
  state: LandingPageBarState;
  facts: LandingPageBarFacts;
  /** Whether the draft differs from a published page. */
  discardable: boolean;
  onPublish: () => void;
  onDiscard: () => void;
}) {
  const t = useTranslation("landingPage");
  const locale = useLocale();
  const timeZone = useBrowserTimeZone();
  const { title, short, detail } = landingPageBarText(state, facts, { locale, timeZone }, t);
  const Icon = barIcons[state.kind];
  const publishing = state.kind === "publishing";
  const [asking, setAsking] = useState(false);
  const publishedDate = facts.publishedAt
    ? publishedDateText(facts.publishedAt, { locale, timeZone })
    : "";

  return (
    <section
      aria-label={t.bar.label}
      className="focus-on-dark flex flex-col gap-3 rounded-2xl bg-night-ink p-4 text-canvas-white max-xl:sticky max-xl:bottom-0 max-xl:z-10 max-xl:order-last max-xl:mt-auto xl:h-16 xl:flex-row xl:items-center xl:justify-between xl:gap-6 xl:px-5 xl:py-0"
    >
      <div className="flex min-w-0 items-center gap-3">
        <Icon
          className={cn("size-5 shrink-0", publishing && "motion-safe:animate-spin")}
          aria-hidden="true"
          focusable="false"
        />
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <div role="status" className="min-w-0">
            <h2
              id={barTitleId}
              tabIndex={-1}
              className="truncate text-base font-semibold outline-none"
            >
              <span className="xl:hidden">{short}</span>
              <span className="max-xl:hidden">{title}</span>
            </h2>
          </div>
          {detail && (
            <p id="landing-bar-detail" className="m-0 text-sm text-ink-light max-xl:hidden">
              {detail}
            </p>
          )}
        </div>
      </div>

      {(discardable || state.kind !== "published") && (
        <div className="flex items-center gap-2 max-xl:w-full">
          {discardable && (
            <PillButton
              variant="line"
              aria-disabled={publishing}
              onClick={() => !publishing && setAsking(true)}
              className="max-xl:h-11! max-xl:flex-1 border-canvas-white text-canvas-white hover:bg-canvas-white hover:text-night-ink"
            >
              {t.discard.confirm}
            </PillButton>
          )}
          {/* aria-disabled keeps the focus on the button while the page is being published. */}
          {state.kind !== "published" && (
            <PillButton
              id={publishButtonId}
              variant="accent"
              aria-disabled={!canPublish(state)}
              aria-busy={publishing || undefined}
              aria-describedby={detail ? "landing-bar-detail" : undefined}
              onClick={onPublish}
              className="max-xl:h-11! max-xl:flex-1"
            >
              <span className="inline-flex items-center gap-2">
                {publishing && (
                  <LoaderCircle
                    className="size-4 motion-safe:animate-spin"
                    aria-hidden="true"
                    focusable="false"
                  />
                )}
                {t.bar.publish}
              </span>
            </PillButton>
          )}
        </div>
      )}

      <ConfirmDialog
        open={asking}
        onOpenChange={setAsking}
        title={t.discard.title}
        description={formatMessage(t.discard.body, { date: publishedDate })}
        confirmLabel={t.discard.confirm}
        cancelLabel={t.discard.cancel}
        closeLabel={t.picker.close}
        onConfirm={() => {
          setAsking(false);
          onDiscard();
        }}
      />
    </section>
  );
}
