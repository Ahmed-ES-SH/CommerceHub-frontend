import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AnsweredView } from "@/app/hooks/website/useCheckoutPage";

/**
 * Reads out why the form was replaced after an answer from Laravel. The alert
 * is on the page from the start, as in CheckoutProblems.
 */
export default function CheckoutStateAlert({
  view,
  storeName,
}: {
  view: AnsweredView | null;
  storeName: string;
}) {
  const t = useTranslation("checkout");
  return (
    <div role="alert" className="sr-only">
      {view === "unavailable" && richMessage(t.unavailableTitle, { store: <bdi>{storeName}</bdi> })}
      {view === "empty" && t.emptyBagTitle}
      {view === "paid" && t.alreadyPaid}
    </div>
  );
}
