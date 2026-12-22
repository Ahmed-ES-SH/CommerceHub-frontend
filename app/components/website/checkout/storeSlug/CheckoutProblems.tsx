import { CircleAlert } from "lucide-react";
import PillLink from "@/app/components/global/PillLink";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CheckoutProblem } from "@/app/hooks/website/useCheckoutPage";
import type { ReactNode } from "react";
import { cn } from "@/app/lib/global/utils";

type ProblemTexts = {
  soldOutItem: string;
  paymentFailed: string;
  stockProblem: string;
  stockShort: string;
};

/** What the page says about the problem, in the words of the shopper. */
function problemMessage(problem: CheckoutProblem, t: ProblemTexts): ReactNode {
  switch (problem.kind) {
    case "soldOut":
      return t.soldOutItem;
    case "payment":
      return t.paymentFailed;
    case "stock":
      return richMessage(problem.triedToPay ? t.stockProblem : t.stockShort, {
        product: <bdi>{problem.productName}</bdi>,
        quantity: problem.available,
      });
  }
}

/**
 * The problem above the payment button. The alert is on the page from the
 * start, so the message that arrives later is read out.
 */
export default function CheckoutProblems({
  problem,
  editCartHref,
  className,
}: {
  problem: CheckoutProblem | null;
  editCartHref: string;
  className?: string;
}) {
  const t = useTranslation("checkout");
  return (
    <div role="alert" className={cn("flex flex-wrap items-center justify-between gap-3 empty:-mt-6 lg:empty:-mt-4", className)}>
      {problem && (
        <>
          <p className="flex min-w-0 items-start gap-2 text-error-brick">
            <CircleAlert aria-hidden="true" className="mt-1 size-4 shrink-0" />
            <span>{problemMessage(problem, t)}</span>
          </p>
          {problem.kind !== "payment" && (
            <PillLink href={editCartHref} variant="lineSmall" className="min-h-12 text-error-brick sm:min-h-[34px]">
              {t.editCart}
            </PillLink>
          )}
        </>
      )}
    </div>
  );
}
