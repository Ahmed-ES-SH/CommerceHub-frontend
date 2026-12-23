import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/** The bag is gone because it was paid for already, maybe in another tab. */
export default function CheckoutPaidBag({
  orderHref,
  backHref,
}: {
  /** The payment result of that order, or null when its number is unknown. */
  orderHref: string | null;
  backHref: string;
}) {
  const t = useTranslation("checkout");
  return (
    <section className="mx-auto max-w-2xl rounded-xl bg-canvas-white p-6 text-center sm:p-10">
      <h2 className="text-headline font-bold text-night-ink">{t.paidTitle}</h2>
      <p className="mt-3 text-dusk-ink">{t.alreadyPaid}</p>
      <PillLink href={orderHref ?? backHref} variant="line" className="mt-6">
        {orderHref ? t.seeOrder : t.backToCart}
      </PillLink>
    </section>
  );
}
