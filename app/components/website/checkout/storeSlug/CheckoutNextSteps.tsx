import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/** What happens after the payment: the three steps of the order. */
export default function CheckoutNextSteps({
  storeName,
  stacked,
  className,
}: {
  storeName: string;
  /** One step per row, to fill the column beside the summary when there is no form. */
  stacked: boolean;
  className?: string;
}) {
  const t = useTranslation("checkout");
  const steps = [
    t.nextSteps.pay,
    t.nextSteps.confirm,
    richMessage(t.nextSteps.ship, { store: <bdi>{storeName}</bdi> }),
  ];

  return (
    <section
      aria-labelledby="checkout-next-heading"
      className={cn("hidden rounded-xl bg-canvas-white p-6 lg:block", className)}
    >
      <h2 id="checkout-next-heading" className="text-xl font-semibold text-night-ink">
        {t.nextHeading}
      </h2>
      <ol className={cn("mt-5 grid gap-5", !stacked && "grid-cols-3")}>
        {steps.map((step, index) => (
          <li key={index} className={cn("flex gap-3", stacked ? "items-center" : "flex-col")}>
            <span
              aria-hidden="true"
              className={cn(
                "grid size-9 shrink-0 place-items-center rounded-full bg-night-ink",
                "font-heading text-sm font-bold text-marigold",
              )}
            >
              {index + 1}
            </span>
            <p className="font-semibold text-night-ink">{step}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
