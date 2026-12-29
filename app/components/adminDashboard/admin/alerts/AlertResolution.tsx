import LocalTime from "@/app/components/global/LocalTime";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlertRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type Props = {
  alert: AdminAlertRow;
  locale: Locale;
  className?: string;
};

/* Who resolved an alert, when, and the note they left, for the two lists of the Alerts page. */
export default function AlertResolution({ alert, locale, className }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const date = <LocalTime iso={alert.resolved_at ?? alert.created_at} locale={locale} kind="dateTime" />;
  const name = <bdi>{alert.resolved_by ?? t.formerAdmin}</bdi>;

  return (
    <div className={cn("flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[0.88rem]", className)}>
      <p className="font-semibold">{richMessage(t.resolvedBy, { name, date })}</p>
      <p dir="auto" className="min-w-0 break-words whitespace-pre-line text-dusk-ink">
        {alert.resolution_note || (alert.is_note_hidden ? t.noteHidden : t.noNote)}
      </p>
    </div>
  );
}
