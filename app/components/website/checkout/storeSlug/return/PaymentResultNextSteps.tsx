"use client";

import { Check } from "lucide-react";
import { useId } from "react";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";

const CIRCLE_CLASS = "grid size-9 shrink-0 place-items-center rounded-full";

/** The checkout's three steps, two of them behind the shopper. */
export default function PaymentResultNextSteps({ storeName }: { storeName: string }) {
  const t = useTranslation("paymentResult");
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-5 rounded-2xl bg-canvas-white p-5 sm:p-6 print:hidden"
    >
      <h2 id={headingId} className="text-xl font-semibold text-night-ink">
        {t.nextHeading}
      </h2>
      <ol className="grid gap-4 sm:grid-cols-3">
        {[t.nextSteps.paid, t.nextSteps.confirmed].map((step) => (
          <li key={step} className="flex items-center gap-3">
            <span className={`${CIRCLE_CLASS} bg-night-ink text-canvas-white`}>
              <Check aria-hidden="true" className="size-5" />
              <span className="sr-only">{t.stepDone}</span>
            </span>
            <span className="text-dusk-ink">{step}</span>
          </li>
        ))}
        <li aria-current="step" className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`${CIRCLE_CLASS} border-[3px] border-night-ink font-heading font-bold text-night-ink`}
          >
            3
          </span>
          <span className="font-semibold text-night-ink">
            {richMessage(t.nextSteps.ship, { store: <bdi>{storeName}</bdi> })}
          </span>
        </li>
      </ol>
    </section>
  );
}
