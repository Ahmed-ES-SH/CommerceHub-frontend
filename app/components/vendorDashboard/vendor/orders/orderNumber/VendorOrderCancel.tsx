import Money from "@/app/components/global/Money";
import PillButton from "@/app/components/global/PillButton";
import type { CancelState } from "@/app/helpers/dashboard/vendorOrderView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

/*
  The cancel row (build notes 7). Offered only while nothing has been packed.
  A suspended store cannot cancel, and the row says why instead of vanishing.
  Hidden for good when the page's one cancel switch is off.
*/
export default function VendorOrderCancel({
  locale,
  order,
  cancel,
  onAsk,
}: {
  locale: Locale;
  order: VendorOrder;
  cancel: CancelState;
  onAsk: () => void;
}) {
  const t = useTranslation("vendorOrders.details.cancel");
  if (cancel === "hidden") return null;

  return (
    <section
      aria-labelledby="order-cancel-heading"
      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-6"
    >
      <div className="flex min-w-0 flex-col gap-1">
        <h2 id="order-cancel-heading" className="font-heading text-[1.2rem] font-extrabold text-night-ink">
          {t.title}
        </h2>
        <p className="text-[0.95rem] text-dusk-ink">
          {cancel === "offered"
            ? richMessage(t.body, { total: <Money cents={order.totals.grand_total_cents} locale={locale} /> })
            : t.suspended}
        </p>
      </div>
      {cancel === "offered" && (
        <PillButton
          variant="line"
          className="min-h-11 border-error-brick px-6 text-error-brick hover:bg-error-brick hover:text-canvas-white"
          onClick={onAsk}
        >
          {t.button}
        </PillButton>
      )}
    </section>
  );
}
