import LocalTime from "@/app/components/global/LocalTime";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

type Props = {
  alert: AdminAlert;
  locale: Locale;
  /** Resolved a moment ago by the person who reads this. */
  byYou: boolean;
  className?: string;
};

/* Who resolved an alert, when, and the note they left, for the two lists of the Alerts page. */
export default function AlertResolution({ alert, locale, byYou, className }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const date = <LocalTime iso={alert.resolved_at ?? alert.created_at} locale={locale} kind="dateTime" />;
  const name = <bdi>{alert.resolved_by ?? t.formerAdmin}</bdi>;
  const who = <p className="font-semibold">{richMessage(byYou ? t.resolvedByYou : t.resolvedBy, { name, date })}</p>;
  const note = (
    <p dir="auto" className="min-w-0 break-words whitespace-pre-line text-dusk-ink">
      {alert.resolution_note || t.noNote}
    </p>
  );

  return (
    <div className={cn("flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[0.88rem]", className)}>
      {who}
      {note}
    </div>
  );
}
