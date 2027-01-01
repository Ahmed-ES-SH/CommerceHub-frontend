"use client";

import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";
import LocalTime from "@/app/components/global/LocalTime";
import PillButton from "@/app/components/global/PillButton";
import type { SendProblem } from "@/app/helpers/dashboard/sendProblem";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";
import type { SendNotice } from "@/app/hooks/dashboard/useCreateStoreSend";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";
import { cn } from "@/app/lib/global/utils";

type Texts = Messages["createStore"]["actions"];
type DemoTexts = Messages["createStore"]["demo"];

/* Why a new store wasn't opened. */
function problemText(problem: SendProblem, t: Texts, locale: Locale): string {
  if (problem.kind === "offline") return t.offline;
  if (problem.kind === "tooMany") return formatPlural(t.tooMany, problem.minutes, locale);
  return t.failed;
}

/* What to do after a resend stopped, said after which part failed. */
function nextStepText(problem: SendProblem, t: Texts, locale: Locale): string {
  switch (problem.kind) {
    case "offline":
      return t.retryOffline;
    case "tooMany":
      return formatPlural(t.retryWait, problem.minutes, locale);
    case "image":
      return t.retryImage;
    case "failed":
      return t.retry;
  }
}

function noticeText(notice: SendNotice, t: Texts, demo: DemoTexts, locale: Locale): ReactNode {
  switch (notice.kind) {
    case "demo":
      return demo[notice.who];
    case "problem":
      return problemText(notice.problem, t, locale);
    case "notSent":
      return `${t.notSent[notice.step]} ${nextStepText(notice.problem, t, locale)}`;
    case "resendLimit":
      return richMessage(notice.afterSave ? t.resendLimitSaved : t.resendLimit, {
        time: <LocalTime iso={notice.until} locale={locale} kind="dateTime" />,
      });
  }
}

/* The end of the form (build notes 08): the button that sends the store, and why it can't be sent. */
export default function CreateStoreSend({ form }: { form: CreateStoreFormState }) {
  const t = useTranslation("createStore.actions");
  const demo = useTranslation("createStore.demo");
  const locale = useLocale();
  const { mode, pending, locked, notice } = form;
  const sendLabel = mode === "rejected" ? t.sendAgain : t.send;
  // A wait that was there when the page opened is a fact, not something that went wrong.
  const isError = notice !== null && !(notice.kind === "resendLimit" && !notice.afterSave);

  return (
    <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-3 lg:col-start-1">
      {/* On the page from the start, so a message that arrives later is read out. */}
      <div
        role="alert"
        className={cn(
          "flex flex-1 basis-64 items-start gap-2 text-[0.9rem] empty:sr-only",
          isError ? "font-semibold text-error-brick" : "text-dusk-ink",
        )}
      >
        {notice && (
          <>
            {isError && <CircleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />}
            <span>{noticeText(notice, t, demo, locale)}</span>
          </>
        )}
      </div>
      <PillButton
        type="submit"
        variant="accent"
        disabled={pending || locked}
        aria-busy={pending}
        className="min-h-12 px-8 max-sm:w-full"
      >
        {pending ? t.sending : sendLabel}
      </PillButton>
    </div>
  );
}
