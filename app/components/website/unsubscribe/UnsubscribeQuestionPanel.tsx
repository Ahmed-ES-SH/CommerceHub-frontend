import { CircleAlert, Clock, LoaderCircle, Mail } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { UnsubscribeProblem } from "@/app/hooks/website/useUnsubscribePage";
import { cn } from "@/app/lib/global/utils";

type UnsubscribeQuestionPanelProps = {
  email: string;
  storeName: string;
  problem: UnsubscribeProblem;
  /** A request is on its way: both buttons wait. */
  locked: boolean;
  /** The store's page while it is open; null when the store is closed or gone. */
  keepHref: string | null;
  onUnsubscribe: () => void;
};

/*
  The question (build notes 21): the address the link carried, what leaving
  means, and the two ways out. Opening the page alone never changes
  anything; only the button does.
*/
export default function UnsubscribeQuestionPanel({
  email,
  storeName,
  problem,
  locked,
  keepHref,
  onUnsubscribe,
}: UnsubscribeQuestionPanelProps) {
  const t = useTranslation("unsubscribe");

  return (
    <div className="flex h-full flex-col justify-between gap-6 rounded-2xl bg-canvas-white p-8 max-sm:gap-4 max-sm:p-4">
      <div className="flex flex-col gap-4">
        <span aria-hidden="true" className="grid size-[72px] place-items-center rounded-full bg-pavement max-sm:hidden">
          <Mail className="size-9 text-night-ink" />
        </span>
        <div className="flex flex-col gap-1.5">
          <span className="text-[1rem] text-dusk-ink">{t.question.addressLabel}</span>
          <bdi dir="ltr" className="font-heading block text-[1.75rem] leading-tight font-extrabold break-words text-night-ink max-sm:text-[1.4rem]">
            {email}
          </bdi>
          <p className="pt-1 text-[1.02rem] text-night-ink">
            {richMessage(t.question.text, { store: <bdi>{storeName}</bdi> })}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {problem && (
          <p
            role="alert"
            className={cn(
              "flex items-start gap-2",
              problem === "failed" ? "text-error-brick" : "text-dusk-ink",
            )}
          >
            {problem === "failed" ? (
              <CircleAlert aria-hidden="true" className="mt-1 size-4 shrink-0" />
            ) : (
              <Clock aria-hidden="true" className="mt-1 size-4 shrink-0" />
            )}
            <span>{problem === "failed" ? t.question.failed : t.question.tooMany}</span>
          </p>
        )}

        <PillButton
          variant="accent"
          className="min-h-12 w-full"
          disabled={locked}
          onClick={onUnsubscribe}
        >
          {locked ? (
            <span className="inline-flex items-center gap-2">
              <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
              {t.question.unsubscribing}
            </span>
          ) : (
            t.question.unsubscribe
          )}
        </PillButton>

        {keepHref &&
          (locked ? (
            <PillButton className="min-h-12 w-full" disabled>
              {t.question.keep}
            </PillButton>
          ) : (
            <PillLink href={keepHref} className="min-h-12 w-full">
              {t.question.keep}
            </PillLink>
          ))}
      </div>
    </div>
  );
}
