import { useTranslation } from "@/app/hooks/global/useTranslations";

/** The saved cart is still being read, so the bag is not empty yet. */
export default function CheckoutLoading() {
  const t = useTranslation("checkout");
  return (
    <p role="status" className="rounded-xl bg-canvas-white p-8 text-center text-sm text-dusk-ink">
      {t.loading}
    </p>
  );
}
