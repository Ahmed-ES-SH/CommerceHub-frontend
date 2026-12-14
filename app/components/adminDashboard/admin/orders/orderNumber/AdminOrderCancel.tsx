import Money from "@/app/components/global/Money";
import PillButton from "@/app/components/global/PillButton";
import type { AdminCancelRow } from "@/app/helpers/dashboard/adminOrderView";
import { possessive } from "@/app/helpers/global/possessive";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { Locale } from "@/app/lib/global/locales";

/* "Cancel and refund" while nothing is packed. Afterwards one sentence says why it is gone. */
export default function AdminOrderCancel({
  locale,
  order,
  row,
  onAsk,
}: {
  locale: Locale;
  order: AdminOrderProgress;
  row: AdminCancelRow;
  onAsk: () => void;
}) {
  const t = useTranslation("adminOrderDetails.cancel");
  if (row === "hidden") return null;
  if (row === "started") return <p className="text-[0.95rem] text-dusk-ink">{t.started}</p>;

  return (
    <section
      aria-labelledby="order-cancel-title"
      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <div className="flex min-w-0 flex-col gap-1">
        <h2 id="order-cancel-title" className="text-[1.15rem] font-bold text-night-ink">{t.title}</h2>
        <p className="text-[0.95rem] text-dusk-ink">
          {richMessage(t.body, {
            customer: <bdi>{order.customer_name}</bdi>,
            total: <Money cents={order.total_cents} locale={locale} />,
            store: <bdi>{possessive(order.store_name, locale)}</bdi>,
          })}
        </p>
      </div>
      <PillButton
        variant="line"
        className="min-h-11 border-error-brick px-6 text-error-brick hover:bg-error-brick hover:text-canvas-white"
        onClick={onAsk}
      >
        {t.button}
      </PillButton>
    </section>
  );
}
