import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/** What happens after the payment: the three steps of the order. */
export default function CheckoutNextSteps({
  storeName,
  className,
}: {
  storeName: string;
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
      className={cn("hidden rounded-t-xl bg-canvas-white p-6 sm:p-8 lg:block", className)}
    >
      <h2 id="checkout-next-heading" className="text-title font-bold text-night-ink">
        {t.nextHeading}
      </h2>
      <ol className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {steps.map((step, index) => (
          <li key={index} className="flex items-start gap-3 sm:flex-col">
            <span
              aria-hidden="true"
              className={cn(
                "grid size-11 shrink-0 place-items-center rounded-full bg-night-ink",
                "font-heading text-lg font-bold text-marigold",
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
