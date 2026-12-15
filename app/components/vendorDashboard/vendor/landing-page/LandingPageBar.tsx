"use client";

import { Check, CircleAlert, LoaderCircle, PencilLine, type LucideIcon } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { canPublish, type LandingPageBarState } from "@/app/helpers/dashboard/landingPageBar";
import {
  landingPageBarText,
  type LandingPageBarFacts,
} from "@/app/helpers/dashboard/landingPageBarText";
import { barTitleId, publishButtonId } from "@/app/helpers/dashboard/landingPageFocus";
import { useBrowserTimeZone } from "@/app/hooks/global/useBrowserTimeZone";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

const barIcons: Record<LandingPageBarState["kind"], LucideIcon> = {
  publishing: LoaderCircle,
  problems: CircleAlert,
  draftNotSaved: CircleAlert,
  publishFailed: CircleAlert,
  empty: PencilLine,
  neverPublished: PencilLine,
  changed: PencilLine,
  published: Check,
};

/*
  The publish bar (build notes 19): what shoppers see now, and the button that
  changes it. On a desktop it stands above the builder; on smaller screens it
  stays at the bottom with one line above the button. Only the title is read
  out when it changes: the draft saves too often to announce every time.
*/
export default function LandingPageBar({
  state,
  facts,
  onPublish,
}: {
  state: LandingPageBarState;
  facts: LandingPageBarFacts;
  onPublish: () => void;
}) {
  const t = useTranslation("landingPage");
  const locale = useLocale();
  const timeZone = useBrowserTimeZone();
  const { title, short, detail } = landingPageBarText(state, facts, { locale, timeZone }, t);
  const Icon = barIcons[state.kind];
  const publishing = state.kind === "publishing";

  return (
    <section
      aria-label={t.bar.label}
      className="focus-on-dark flex flex-col gap-3 rounded-2xl bg-night-ink p-4 text-canvas-white max-xl:sticky max-xl:bottom-0 max-xl:z-10 max-xl:order-last max-xl:mt-auto xl:flex-row xl:items-center xl:justify-between xl:gap-6 xl:p-6"
    >
      <div className="flex min-w-0 items-center gap-3 xl:gap-4">
        <Icon
          className={cn("size-5 shrink-0 xl:size-8", publishing && "motion-safe:animate-spin")}
          aria-hidden="true"
          focusable="false"
        />
        <div className="flex min-w-0 flex-col gap-1">
          <div role="status">
            <h2 id={barTitleId} tabIndex={-1} className="font-bold outline-none xl:text-headline">
              <span className="xl:hidden">{short}</span>
              <span className="max-xl:hidden">{title}</span>
            </h2>
          </div>
          {detail && (
            <p id="landing-bar-detail" className="m-0 text-[0.92rem] text-ink-light max-xl:hidden">
              {detail}
            </p>
          )}
        </div>
      </div>

      {/* aria-disabled keeps the focus on the button while the page is being published. */}
      {state.kind !== "published" && (
        <PillButton
          id={publishButtonId}
          variant="accent"
          aria-disabled={!canPublish(state)}
          aria-busy={publishing || undefined}
          aria-describedby={detail ? "landing-bar-detail" : undefined}
          onClick={onPublish}
          className="max-xl:w-full"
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
    </section>
  );
}
