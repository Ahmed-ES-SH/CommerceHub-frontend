import { Undo2 } from "lucide-react";
import Money from "@/app/components/global/Money";
import PillButton from "@/app/components/global/PillButton";
import { ENABLE_CANCEL_AND_REFUND } from "@/app/helpers/dashboard/cancelMyOrder";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useCancelMyOrder from "@/app/hooks/dashboard/useCancelMyOrder";
import type { OrderView } from "@/app/helpers/dashboard/myOrderView";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = {
  order: ShopperOrder;
  view: OrderView;
  locale: Locale;
  cancelState: ReturnType<typeof useCancelMyOrder>;
};

/* "Need to cancel?" (build notes 18): the last panel, only while cancelling works. */
export default function OrderCancelPanel({ order, view, locale, cancelState }: Props) {
  const t = useTranslation("myOrders.details");
  if (view.panel === "hidden") return null;
  if (view.panel === "cancel" && !ENABLE_CANCEL_AND_REFUND) return null;

  return (
    <section
      aria-labelledby="cancel-heading"
      className="flex flex-col print:hidden lg:col-start-1 lg:row-start-2"
    >
      <div className="flex flex-1 flex-col justify-between gap-6 rounded-t-2xl bg-canvas-white p-6 sm:p-8">
        {view.panel === "cancel" ? (
          <>
            <div className="flex items-start gap-5">
              <Undo2 aria-hidden="true" focusable="false" className="mt-0.5 size-9 shrink-0 text-night-ink rtl:-scale-x-100" />
              <div className="flex flex-col gap-1">
                <h2 id="cancel-heading" className="font-heading text-[1.6rem] leading-none font-extrabold text-night-ink">
                  {t.panel.cancelTitle}
                </h2>
                <p className="text-dusk-ink">
                  {richMessage(t.panel.cancelText, {
                    store: <bdi>{order.store.name}</bdi>,
                    amount: <Money cents={order.totals.grand_total_cents} locale={locale} />,
                  })}
                </p>
              </div>
            </div>
            <PillButton
              variant="line"
              className="min-h-11 self-start border-error-brick text-error-brick hover:bg-error-brick hover:text-canvas-white"
              onClick={() => cancelState.setDialog("refund")}
            >
              {t.buttons.cancelRefund}
            </PillButton>
          </>
        ) : (
          <p id="cancel-heading" className="text-dusk-ink">
            {view.panel === "processing"
              ? richMessage(t.panel.processing, { store: <bdi>{order.store.name}</bdi> })
              : t.panel.shipped}
          </p>
        )}
      </div>
      <div aria-hidden="true" className="kerb -ms-1.5 -me-1.5" />
    </section>
  );
}
