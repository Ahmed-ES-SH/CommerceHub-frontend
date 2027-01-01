"use client";

import { CircleAlert } from "lucide-react";
import { useRef, type ReactNode } from "react";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { CheckoutProblem } from "@/app/helpers/website/checkoutProblem";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";
import { cn } from "@/app/lib/global/utils";

const ACTION_CLASS = "min-h-12 text-error-brick sm:min-h-[34px]";

/** What the page says about the problem, in the words of the shopper. */
function problemMessage(problem: CheckoutProblem, t: Messages["checkout"], locale: Locale): ReactNode {
  switch (problem.kind) {
    case "soldOut":
      return t.soldOutItem;
    case "stock":
      return richMessage(problem.triedToPay ? t.stockProblem : t.stockShort, {
        product: <bdi>{problem.productName}</bdi>,
        quantity: problem.available,
      });
    case "stockLost":
      return problem.productName === null
        ? t.stockLostUnnamed
        : richMessage(t.stockLost, { product: <bdi>{problem.productName}</bdi> });
    case "alreadyPaid":
      return t.alreadyPaid;
    case "payment":
      return t.paymentFailed;
    case "demoReadOnly":
      return t.demoReadOnly;
    case "paymentWait":
      return formatPlural(t.paymentWait, problem.seconds, locale);
    case "total":
      return t.totalFailed;
    case "totalWait":
      return formatPlural(t.totalWait, problem.seconds, locale);
  }
}

type Props = {
  problem: CheckoutProblem | null;
  editCartHref: string;
  /** The payment result of the order that was paid already, or null when its number is unknown. */
  paidOrderHref: string | null;
  retryTotal: () => void;
  /** "Try again" has to wait. */
  retryBlocked: boolean;
  className?: string;
};

/**
 * The problem above the payment button. The alert is on the page from the
 * start, so the message that arrives later is read out.
 */
export default function CheckoutProblems({
  problem,
  editCartHref,
  paidOrderHref,
  retryTotal,
  retryBlocked,
  className,
}: Props) {
  const t = useTranslation("checkout");
  const locale = useLocale();
  const alertRef = useRef<HTMLDivElement>(null);

  function retry() {
    // The button goes away while the total is on its way.
    alertRef.current?.focus();
    retryTotal();
  }

  function action(kind: CheckoutProblem["kind"]): ReactNode {
    switch (kind) {
      case "soldOut":
      case "stock":
      case "stockLost":
        return (
          <PillLink href={editCartHref} variant="lineSmall" className={ACTION_CLASS}>
            {t.editCart}
          </PillLink>
        );
      case "alreadyPaid":
        return paidOrderHref && (
          <PillLink href={paidOrderHref} variant="lineSmall" className={ACTION_CLASS}>
            {t.seeOrder}
          </PillLink>
        );
      case "total":
      case "totalWait":
        return (
          <PillButton variant="lineSmall" disabled={retryBlocked} onClick={retry} className={ACTION_CLASS}>
            {t.tryAgain}
          </PillButton>
        );
      // The payment button itself says "Try again".
      case "payment":
      case "paymentWait":
      // Nothing the demo admin can do about it.
      case "demoReadOnly":
        return null;
    }
  }

  return (
    <div
      ref={alertRef}
      role="alert"
      tabIndex={-1}
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 outline-none empty:-mt-6 lg:empty:-mt-4",
        className,
      )}
    >
      {problem && (
        <>
          <p className="flex min-w-0 items-start gap-2 text-error-brick">
            <CircleAlert aria-hidden="true" className="mt-1 size-4 shrink-0" />
            <span>{problemMessage(problem, t, locale)}</span>
          </p>
          {action(problem.kind)}
        </>
      )}
    </div>
  );
}
