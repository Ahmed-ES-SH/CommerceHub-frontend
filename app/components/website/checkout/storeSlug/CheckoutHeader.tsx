import Link from "next/link";
import { richMessage } from "@/app/helpers/global/richMessage";
import { CHECKOUT_HEADING_ID } from "@/app/helpers/website/cartFocus";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/** The awning over the checkout: the way back, the bag's store and the lede. */
export default function CheckoutHeader({
  storeName,
  backHref,
}: {
  storeName: string;
  backHref: string;
}) {
  const t = useTranslation("checkout");
  return (
    <header className="awning-compact focus-on-dark z-2">
      <div className="site-wrap flex flex-col gap-1.5 text-canvas-white">
        <Link href={backHref} className="min-h-11 self-start underline underline-offset-4">
          {t.backToCart}
        </Link>
        <h1 id={CHECKOUT_HEADING_ID} tabIndex={-1} className="text-tool-title">
          {richMessage(t.title, { store: <bdi>{storeName}</bdi> })}
        </h1>
        <p>{t.lede}</p>
      </div>
    </header>
  );
}
