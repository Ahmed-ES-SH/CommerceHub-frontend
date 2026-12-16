import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/** The signed-out shopper signs in before the address form is theirs to fill. */
export default function CheckoutSignIn({
  signInHref,
  className,
}: {
  /** Where the shopper signs in, to come back to this checkout. */
  signInHref: string;
  className?: string;
}) {
  const t = useTranslation("checkout");

  return (
    <section className={cn("min-w-0 rounded-xl bg-canvas-white p-6", className)}>
      <h2 className="text-xl font-semibold text-night-ink">{t.signInTitle}</h2>
      <p className="mt-2 text-dusk-ink">{t.signInFirst}</p>
      <PillLink href={signInHref} variant="accent" className="mt-5 min-h-12 w-full sm:w-auto">
        {t.signInToContinue}
      </PillLink>
    </section>
  );
}
