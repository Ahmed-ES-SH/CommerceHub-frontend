import Link from "next/link";
import { CircleAlert, Clock, LoaderCircle, Mail } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { UnsubscribeProblem } from "@/app/hooks/website/useUnsubscribePage";
import { cn } from "@/app/lib/global/utils";

type UnsubscribeQuestionPanelProps = {
  email: string;
  storeName: string;
  problem: UnsubscribeProblem | null;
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
  const locale = useLocale();
  // After a try that didn't succeed, the link can't promise that the subscription is still there.
  const keepSentence = richMessage(problem ? t.done.visit : t.question.keep, {
    store: <bdi>{storeName}</bdi>,
  });

  return (
    <div className="flex flex-col gap-6 rounded-2xl bg-canvas-white p-6 max-sm:p-4">
      <div className="flex items-start gap-4">
        <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-pavement max-sm:hidden">
          <Mail className="size-6 text-night-ink" />
        </span>
        <div className="flex flex-col gap-1.5">
          <span className="text-[1rem] text-dusk-ink">{t.question.addressLabel}</span>
          <p className="text-xl font-semibold text-night-ink wrap-anywhere">
            <bdi dir="ltr">{email}</bdi>
          </p>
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
              problem.kind === "unconfirmed" ? "text-error-brick" : "text-dusk-ink",
            )}
          >
            {problem.kind === "unconfirmed" ? (
              <CircleAlert aria-hidden="true" className="mt-1 size-4 shrink-0" />
            ) : (
              <Clock aria-hidden="true" className="mt-1 size-4 shrink-0" />
            )}
            <span>
              {problem.kind === "unconfirmed"
                ? t.question.unconfirmed
                : formatPlural(t.question.tooMany, Math.ceil(problem.seconds / 60), locale)}
            </span>
          </p>
        )}

        {/* aria-disabled, not disabled: the pressed button keeps the focus while it sends. */}
        <PillButton
          variant="accent"
          className="min-h-12 w-full"
          aria-disabled={locked}
          aria-busy={locked}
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
            <p className="flex min-h-11 items-center justify-center text-center font-semibold text-dusk-ink">
              <span>{keepSentence}</span>
            </p>
          ) : (
            <Link
              href={keepHref}
              className="inline-flex min-h-11 items-center justify-center text-center font-semibold text-awning-cobalt underline underline-offset-4"
            >
              <span>{keepSentence}</span>
            </Link>
          ))}
      </div>
    </div>
  );
}
