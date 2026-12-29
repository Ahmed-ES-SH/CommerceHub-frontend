import { CircleAlert } from "lucide-react";
import Link from "next/link";
import LocalTime from "@/app/components/global/LocalTime";
import PillButton from "@/app/components/global/PillButton";
import { adminOrderAlertMessage, type AdminOrderAlertFacts } from "@/app/helpers/dashboard/adminOrderAlertMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { OrderAlert } from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";

/* An open alert: what went wrong at the start, then what to do about it beside a start rule. */
export default function AdminOrderAlert({
  locale,
  order,
  alert,
  title,
  onResolve,
}: {
  locale: Locale;
  order: AdminOrderAlertFacts;
  alert: OrderAlert;
  title: string;
  onResolve: () => void;
}) {
  const text = useTranslation("adminOrderDetails");
  const t = text.alert;
  const { amount, headline, detail, steps } = adminOrderAlertMessage(alert.type, { facts: order, text, locale });
  const titleId = `order-alert-title-${alert.id}`;

  return (
    <section
      aria-labelledby={titleId}
      className="focus-on-dark grid grid-cols-1 items-start gap-5 rounded-[14px] bg-night-ink p-5 text-canvas-white max-sm:p-4 md:grid-cols-2 md:gap-6"
    >
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex items-center gap-2.5">
          <CircleAlert className="size-5 flex-none text-marigold" aria-hidden="true" focusable="false" />
          <h2 id={titleId} className="text-[1.15rem] leading-tight font-bold text-canvas-white">
            {title}
          </h2>
        </div>
        {amount && <p className="tnum font-heading text-[1.8rem] leading-none font-extrabold">{amount}</p>}
        <div className="flex flex-col gap-1">
          {headline && <p className="text-[1.05rem] font-bold">{headline}</p>}
          {detail && <p className="text-[0.95rem] text-ink-light">{detail}</p>}
          <p className="text-[0.9rem] text-ink-haze">
            <LocalTime iso={alert.created_at} locale={locale} kind="dateTime" />
          </p>
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-3 border-s-2 border-ink-rule ps-4">
        <h3 className="text-[1rem] font-bold">{t.todo}</h3>
        {steps.length === 1 ? (
          <p className="text-[0.95rem] text-ink-light">{steps[0]}</p>
        ) : (
          <ol className="flex list-decimal flex-col gap-2 ps-5 text-[0.95rem] text-ink-light marker:font-bold marker:text-marigold">
            {steps.map((step, index) => (
              <li key={index} className="ps-1">{step}</li>
            ))}
          </ol>
        )}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <PillButton variant="accent" onClick={onResolve}>{t.resolve}</PillButton>
          <Link
            href={routes.admin.alerts(locale)}
            className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-marigold"
          >
            {t.seeAll}
          </Link>
        </div>
      </div>
    </section>
  );
}
