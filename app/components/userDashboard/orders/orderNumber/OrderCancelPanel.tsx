import { CircleAlert } from "lucide-react";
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

export default function OrderCancelPanel({ order, view, locale, cancelState }: Props) {
  const t = useTranslation("myOrders.details");
  if (cancelState.message) {
    return (
      <p role="status" className="rounded-xl border border-kerb-line bg-canvas-white p-4 font-semibold">
        {t.dialog[cancelState.message]}
      </p>
    );
  }
  if (view.panel === "cancel" && !ENABLE_CANCEL_AND_REFUND) return null;
  if (view.panel === "hidden" && !view.buttons.includes("cancelUnpaid")) return null;

  return (
    <section className="rounded-xl border border-kerb-line bg-canvas-white p-5 sm:p-6">
      {view.panel !== "hidden" && (
        <PanelText order={order} view={view} locale={locale} cancelState={cancelState} />
      )}
      {view.buttons.includes("cancelUnpaid") && (
        <PillButton
          variant="line"
          className="min-h-11"
          onClick={() => cancelState.setDialog("unpaid")}
        >
          {t.buttons.cancelUnpaid}
        </PillButton>
      )}
    </section>
  );
}

function PanelText({ order, view, locale, cancelState }: Props) {
  const t = useTranslation("myOrders.details");
  const amount = <Money cents={order.totals.grand_total_cents} locale={locale} />;
  if (view.panel === "hidden") return null;
  if (view.panel === "cancel") {
    return (
      <>
        <h2 className="text-xl font-bold">{t.panel.cancelTitle}</h2>
        <p className="mt-2 text-dusk-ink">
          {richMessage(t.panel.cancelText, {
            store: <bdi>{order.store.name}</bdi>,
            amount,
          })}
        </p>
        {ENABLE_CANCEL_AND_REFUND && (
          <PillButton
            variant="line"
            className="mt-4 min-h-11"
            onClick={() => cancelState.setDialog("refund")}
          >
            {t.buttons.cancelRefund}
          </PillButton>
        )}
      </>
    );
  }
  return (
    <p className="flex items-start gap-3 text-dusk-ink">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <span>
        {view.panel === "processing"
          ? richMessage(t.panel.processing, { store: <bdi>{order.store.name}</bdi> })
          : t.panel.shipped}
      </span>
    </p>
  );
}
