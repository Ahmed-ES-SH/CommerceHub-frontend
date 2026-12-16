"use client";

import { CircleAlert } from "lucide-react";
import LocalTime from "@/app/components/global/LocalTime";
import PillButton from "@/app/components/global/PillButton";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* The end of the form (build notes 08): the button that sends the store, and why it can't be sent. */
export default function CreateStoreSend({ form }: { form: CreateStoreFormState }) {
  const t = useTranslation("createStore.actions");
  const locale = useLocale();
  const { mode, pending, failure, limitReached, retryAt } = form;
  const sendLabel = mode === "rejected" ? t.sendAgain : t.send;

  return (
    <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-3 lg:col-start-1">
      {limitReached && (
        <p className="m-0 flex-1 basis-64 text-[0.9rem] text-dusk-ink" role="status">
          {richMessage(t.tooMany, {
            time: <LocalTime iso={retryAt} locale={locale} kind="time" />,
          })}
        </p>
      )}
      {failure && (
        <p
          role="alert"
          className="m-0 flex flex-1 basis-64 items-start gap-2 text-[0.9rem] font-semibold text-error-brick"
        >
          <CircleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
          {failure}
        </p>
      )}
      <PillButton
        type="submit"
        variant="accent"
        disabled={pending || limitReached}
        aria-busy={pending}
        className="min-h-12 px-8 max-sm:w-full"
      >
        {pending ? t.sending : sendLabel}
      </PillButton>
    </div>
  );
}
