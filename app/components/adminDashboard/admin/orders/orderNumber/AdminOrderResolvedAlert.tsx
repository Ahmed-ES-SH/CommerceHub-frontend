import { CircleCheck } from "lucide-react";
import type { ReactNode } from "react";
import LocalTime from "@/app/components/global/LocalTime";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { OrderAlert } from "@/app/lib/global/orderTypes";

/*
  Who resolved an alert, when, and the note they left. The payment badge
  still says "Refund failed": this note is the record (DECISIONS.md).
*/
export default function AdminOrderResolvedAlert({
  id,
  locale,
  alert,
  title,
  children,
}: {
  id: string;
  locale: Locale;
  alert: OrderAlert;
  title: string;
  /** What is still left to do, when resolving didn't settle it. */
  children?: ReactNode;
}) {
  const t = useTranslation("adminOrderDetails.alert");
  const date = alert.resolved_at && <LocalTime iso={alert.resolved_at} locale={locale} kind="date" />;
  const name = <bdi>{alert.resolved_by ?? t.formerAdmin}</bdi>;

  return (
    <section
      id={id}
      tabIndex={-1}
      aria-label={title}
      className="flex items-start gap-3 border-t-2 border-night-ink pt-4 text-night-ink outline-none"
    >
      <CircleCheck className="mt-0.5 size-5 flex-none" aria-hidden="true" focusable="false" />
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-[0.9rem] font-semibold text-dusk-ink">{title}</p>
        <p className="text-[1.05rem] font-bold">{richMessage(t.resolvedBy, { name, date })}</p>
        {alert.resolution_note && (
          <p dir="auto" className="break-words whitespace-pre-line">{alert.resolution_note}</p>
        )}
        {children}
      </div>
    </section>
  );
}
