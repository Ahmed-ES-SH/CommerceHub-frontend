"use client";

import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  What happens after the store is sent (build notes 08): the three steps of
  the review, in the order they come.
*/
export default function CreateStoreNextSteps() {
  const t = useTranslation("createStore");
  const steps = [t.steps.one, t.steps.two, t.steps.three];

  return (
    <section aria-label={t.panels.next} className="flex flex-col gap-5 rounded-2xl bg-awning-mist p-8 max-sm:p-5">
      <h2 className="font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:120%] text-night-ink">
        {t.panels.next}
      </h2>
      <ol className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step} className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="tnum font-heading text-[2.8rem] leading-none font-extrabold text-night-ink [font-stretch:115%]"
            >
              {index + 1}
            </span>
            <p className="m-0 pt-1 text-[1rem] font-semibold text-night-ink">{step}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
