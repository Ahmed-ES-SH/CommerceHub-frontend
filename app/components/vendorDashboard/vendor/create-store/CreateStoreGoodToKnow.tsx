"use client";

import { CircleAlert, Percent, Store, Wallet } from "lucide-react";
import LocalTime from "@/app/components/global/LocalTime";
import PillButton from "@/app/components/global/PillButton";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";

type CreateStoreGoodToKnowProps = {
  form: CreateStoreFormState;
};

/*
  The last panel of the page: what the seller should know, and the button
  that sends the store for review (build notes 08).
*/
export default function CreateStoreGoodToKnow({ form }: CreateStoreGoodToKnowProps) {
  const t = useTranslation("createStore");
  const locale = useLocale();
  const { mode, pending, failure, limitReached, retryAt } = form;
  const facts = [
    { icon: Store, text: t.facts.oneStore },
    { icon: Wallet, text: t.facts.payments },
    { icon: Percent, text: t.facts.fee },
  ];
  const sendLabel = mode === "rejected" ? t.actions.sendAgain : t.actions.send;

  return (
    <section
      aria-label={t.panels.goodToKnow}
      className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-kerb-line bg-canvas-white p-8 max-sm:p-5"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <h2 className="font-heading text-[1.45rem] leading-tight font-extrabold [font-stretch:120%]">
          {t.panels.goodToKnow}
        </h2>
        <ul className="m-0 grid list-none gap-5 p-0 md:grid-cols-3">
          {facts.map((fact) => {
            const Icon = fact.icon;
            return (
              <li key={fact.text} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-10 flex-none items-center justify-center rounded-full bg-pavement text-night-ink"
                >
                  <Icon className="size-5" />
                </span>
                <p className="m-0 text-[0.95rem] font-semibold text-night-ink">{fact.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="flex shrink-0 flex-col items-start gap-3">
        <PillButton
          type="submit"
          variant="accent"
          disabled={pending || limitReached}
          aria-busy={pending}
          className="min-h-12 px-8"
        >
          {pending ? t.actions.sending : sendLabel}
        </PillButton>
        {limitReached && (
          <p className="m-0 max-w-[34ch] text-[0.9rem] text-dusk-ink" role="status">
            {richMessage(t.actions.tooMany, {
              time: <LocalTime iso={retryAt} locale={locale} kind="time" />,
            })}
          </p>
        )}
        {failure && (
          <p
            role="alert"
            className="m-0 flex items-start gap-2 text-[0.9rem] font-semibold text-error-brick"
          >
            <CircleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
            {failure}
          </p>
        )}
      </div>
    </section>
  );
}
