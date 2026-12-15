"use client";

import { useTranslation } from "@/app/hooks/global/useTranslations";

/* How the list becomes a newsletter in three steps, because CommerceHub sends none itself (build notes 21). */
export default function VendorSubscribersSteps() {
  const t = useTranslation("subscribers.steps");
  const steps = [t.export, t.open, t.link];

  return (
    <section
      aria-labelledby="subscriber-steps"
      className="flex min-w-0 flex-col justify-between gap-6 rounded-2xl bg-awning-mist p-6 text-night-ink max-sm:p-4"
    >
      <div className="flex flex-col gap-1">
        <h2 id="subscriber-steps" className="font-heading text-[1.45rem] font-extrabold">
          {t.title}
        </h2>
        <p className="text-[0.96rem]">{t.text}</p>
      </div>
      <ol className="m-0 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3">
        {steps.map(({ title, text }, index) => (
          <li key={title} className="flex gap-3 max-md:items-center md:flex-col">
            <span
              aria-hidden="true"
              className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-night-ink bg-canvas-white font-heading text-[1.7rem] font-extrabold"
            >
              {index + 1}
            </span>
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="font-bold">{title}</p>
              <p className="text-[0.9rem]">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
