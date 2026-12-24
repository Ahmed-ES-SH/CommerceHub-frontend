"use client";

import AdminOrderCancelDialog from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderCancelDialog";
import Money from "@/app/components/global/Money";
import PillButton from "@/app/components/global/PillButton";
import { ADMIN_ORDER_TITLE_ID, type AdminCancelRow } from "@/app/helpers/dashboard/adminOrderView";
import {
  cancelAdminOrder,
  type CancelClosedText,
  type CancelProblemText,
} from "@/app/helpers/dashboard/cancelAdminOrder";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { possessive } from "@/app/helpers/global/possessive";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useAdminOrderQuestion } from "@/app/hooks/dashboard/useAdminOrderQuestion";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/** What the row and its dialog need of the order: no email and no address. */
export type AdminOrderCancelFacts = {
  number: string;
  storeName: string;
  customerName: string;
  totalCents: number;
  shareCents: number;
  couponCode: string | null;
};

/*
  "Cancel and refund" while nothing is packed. Afterwards one sentence says why
  it is gone. It stays on the page when the row is hidden, so it can still say
  how the cancellation ended.
*/
export default function AdminOrderCancel({
  locale,
  row,
  order,
}: {
  locale: Locale;
  row: AdminCancelRow;
  order: AdminOrderCancelFacts;
}) {
  const t = useTranslation("adminOrderDetails.cancel");
  const dialog = useTranslation("adminOrderDetails.dialog");
  const { showToast } = useToast();
  const question = useAdminOrderQuestion<"cancel", CancelClosedText, CancelProblemText>((text) => {
    showToast(formatMessage(dialog[text], { number: isolate(order.number) }), null);
    // The button may be gone, and the statuses at the top have changed.
    document.getElementById(ADMIN_ORDER_TITLE_ID)?.focus();
  });

  return (
    <>
      {row === "started" && <p className="text-[0.95rem] text-dusk-ink">{t.started}</p>}
      {row === "offered" && (
        <section
          aria-labelledby="order-cancel-title"
          className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-night-ink pt-4"
        >
          <div className="flex min-w-0 flex-col gap-1">
            <h2 id="order-cancel-title" className="text-[1.15rem] leading-tight font-bold text-night-ink">{t.title}</h2>
            <p className="text-[0.95rem] text-dusk-ink">
              {richMessage(t.body, {
                customer: <bdi>{order.customerName}</bdi>,
                total: <Money cents={order.totalCents} locale={locale} />,
                store: <bdi>{possessive(order.storeName, locale)}</bdi>,
              })}
            </p>
          </div>
          <PillButton
            variant="line"
            className="min-h-11 border-error-brick px-6 text-error-brick hover:bg-error-brick hover:text-canvas-white"
            onClick={() => question.ask("cancel")}
          >
            {t.button}
          </PillButton>
        </section>
      )}
      <AdminOrderCancelDialog
        locale={locale}
        order={order}
        open={question.subject !== null}
        busy={question.busy}
        error={question.problem && dialog[question.problem]}
        onClose={question.close}
        onConfirm={() => question.send(() => cancelAdminOrder(order.number, locale))}
      />
    </>
  );
}
