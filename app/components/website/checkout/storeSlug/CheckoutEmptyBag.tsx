import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/** The bag of this store is empty: nothing to pay for yet. */
export default function CheckoutEmptyBag({ backHref }: { backHref: string }) {
  const t = useTranslation("checkout");
  return (
    <section className="mx-auto max-w-2xl rounded-xl border-2 border-dashed border-kerb-line bg-canvas-white p-6 text-center sm:p-10">
      <h2 className="text-headline font-bold text-night-ink">{t.emptyBagTitle}</h2>
      <p className="mt-3 text-dusk-ink">{t.emptyBagText}</p>
      <PillLink href={backHref} variant="line" className="mt-6">
        {t.backToCart}
      </PillLink>
    </section>
  );
}
