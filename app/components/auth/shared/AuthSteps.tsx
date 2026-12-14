import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";
import type { Locale } from "@/app/lib/global/locales";

type StepState = "done" | "current" | "none";

type AuthStep = {
  key: string;
  title: string;
  body: string;
  /** "done" marks the step as finished, "current" as the one being done. */
  state?: "done" | "current";
};

/** The ring around the step number, one look per state. */
const STEP_CIRCLE_CLASS: Record<StepState, string> = {
  done: "bg-night-ink text-canvas-white",
  current: "border-[3px] border-night-ink bg-canvas-white",
  none: "border-2 border-night-ink",
};

type AuthStepsProps = {
  locale: Locale;
  /** id for the <h2>, which labels the aside. */
  id: string;
  title: string;
  steps: AuthStep[];
  /**
   * The words a screen reader reads for a finished step. A page whose steps
   * are never marked as done leaves it out.
   */
  doneLabel?: string;
  /** The note under the list. */
  children: ReactNode;
};

// The side column of an auth page: numbered steps, then a note. Step numbers
// use Latin digits in both languages. A step may be marked as done or as the
// one being done; a step without a mark keeps its number.
export default function AuthSteps({ locale, id, title, steps, doneLabel, children }: AuthStepsProps) {
  const number = new Intl.NumberFormat(locale, { numberingSystem: "latn" });

  return (
    <aside className="flex flex-col gap-10 lg:pt-2" aria-labelledby={id}>
      <div className="flex flex-col gap-6">
        <h2 id={id} className="m-0 text-headline">
          {title}
        </h2>
        <ol className="m-0 flex list-none flex-col gap-6 p-0">
          {steps.map((step, index) => {
            const state: StepState = step.state ?? "none";

            return (
              <li
                key={step.key}
                className="flex items-start gap-4"
                aria-current={state === "current" ? "step" : undefined}
              >
                <span
                  className={cn(
                    "tnum inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full font-heading text-[1.3rem] font-extrabold [font-stretch:130%]",
                    STEP_CIRCLE_CLASS[state],
                  )}
                >
                  {state === "done" ? (
                    <>
                      <Check className="size-6" aria-hidden="true" focusable="false" />
                      <span className="sr-only">{number.format(index + 1)}</span>
                      {doneLabel && <span className="sr-only">{doneLabel}</span>}
                    </>
                  ) : (
                    number.format(index + 1)
                  )}
                </span>
                <div className="grid gap-1 pt-0.5">
                  <h3 className="m-0 text-[1.05rem] leading-[1.3] font-semibold">{step.title}</h3>
                  <p className="m-0 max-w-[42ch] text-dusk-ink">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      {children}
    </aside>
  );
}
