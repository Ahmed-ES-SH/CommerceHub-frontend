"use client";

import { Percent, Store, Wallet } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  What the seller should know before filling in the form (build notes 08): the
  three steps of the review, in the order they come, and the terms.
*/
export default function CreateStoreInfoBand() {
  const t = useTranslation("createStore");
  const steps = [t.steps.one, t.steps.two, t.steps.three];
  const facts = [
    { Icon: Store, text: t.facts.oneStore },
    { Icon: Wallet, text: t.facts.payments },
    { Icon: Percent, text: t.facts.fee },
  ];
  const title = "m-0 mb-2.5 text-[1.05rem] font-bold";
  const list = "m-0 flex list-none flex-col gap-2 p-0 text-[0.95rem]";

  return (
    <div className="grid gap-x-12 gap-y-5 rounded-2xl bg-awning-mist px-8 py-5 text-night-ink max-sm:px-5 md:grid-cols-2">
      <section aria-labelledby="create-store-next">
        <h2 id="create-store-next" className={title}>
          {t.panels.next}
        </h2>
        <ol className={list}>
          {steps.map((step, index) => (
            <li key={step} className="flex items-baseline gap-2.5">
              <span aria-hidden="true" className="tnum w-5 flex-none text-center font-heading leading-none font-extrabold">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="create-store-facts">
        <h2 id="create-store-facts" className={title}>
          {t.panels.goodToKnow}
        </h2>
        <ul className={list}>
          {facts.map(({ Icon, text }) => (
            <li key={text} className="flex items-start gap-2.5">
              <Icon className="mt-0.5 size-5 flex-none" aria-hidden="true" focusable="false" />
              {text}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
