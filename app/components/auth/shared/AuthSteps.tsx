import type { ReactNode } from "react";
import type { Locale } from "@/app/lib/global/locales";

type AuthStep = { key: string; title: string; body: string };

type AuthStepsProps = {
  locale: Locale;
  /** id for the <h2>, which labels the aside. */
  id: string;
  title: string;
  steps: AuthStep[];
  /** The note under the list. */
  children: ReactNode;
};

// The side column of an auth page: numbered steps, then a note. Step numbers
// use Latin digits in both languages.
export default function AuthSteps({ locale, id, title, steps, children }: AuthStepsProps) {
  const number = new Intl.NumberFormat(locale, { numberingSystem: "latn" });

  return (
    <aside className="flex flex-col gap-10 lg:pt-2" aria-labelledby={id}>
      <div className="flex flex-col gap-6">
        <h2 id={id} className="m-0 text-headline">
          {title}
        </h2>
        <ol className="m-0 flex list-none flex-col gap-6 p-0">
          {steps.map((step, index) => (
            <li key={step.key} className="flex items-start gap-4">
              <span className="tnum inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-2 border-night-ink font-heading text-[1.3rem] font-extrabold [font-stretch:130%]">
                {number.format(index + 1)}
              </span>
              <div className="grid gap-1 pt-0.5">
                <h3 className="m-0 text-[1.05rem] leading-[1.3] font-semibold">{step.title}</h3>
                <p className="m-0 max-w-[42ch] text-dusk-ink">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {children}
    </aside>
  );
}
