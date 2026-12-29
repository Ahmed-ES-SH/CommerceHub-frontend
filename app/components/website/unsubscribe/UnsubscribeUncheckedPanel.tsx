import { useTransition } from "react";
import { useRouter } from "next/navigation";
import LoadError from "@/app/components/global/LoadError";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { UnsubscribeLink } from "@/app/lib/website/unsubscribe";

type UnsubscribeUncheckedPanelProps = {
  answer: Extract<UnsubscribeLink, { kind: "unchecked" | "tooMany" }>;
};

/*
  Nobody could check the link, which says nothing about it: the panel never
  calls it wrong. "Try again" asks the server for the page again.
*/
export default function UnsubscribeUncheckedPanel({ answer }: UnsubscribeUncheckedPanelProps) {
  const t = useTranslation("unsubscribe.unchecked");
  const locale = useLocale();
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();
  const texts =
    answer.kind === "tooMany"
      ? { title: t.tooManyTitle, body: formatPlural(t.tooManyBody, Math.ceil(answer.seconds / 60), locale) }
      : { title: t.title, body: t.body };

  return (
    <div className="w-full">
      <LoadError
        {...texts}
        tryAgain={t.tryAgain}
        busyLabel={t.retrying}
        isRetrying={isRetrying}
        onRetry={() => startRetry(() => router.refresh())}
      />
    </div>
  );
}
