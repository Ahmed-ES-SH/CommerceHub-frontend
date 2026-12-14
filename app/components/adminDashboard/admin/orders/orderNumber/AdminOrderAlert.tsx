import { CircleAlert } from "lucide-react";
import Link from "next/link";
import LocalTime from "@/app/components/global/LocalTime";
import PillButton from "@/app/components/global/PillButton";
import { adminOrderAlertMessage } from "@/app/helpers/dashboard/adminOrderAlertMessage";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* An open alert: what went wrong at the start, what to do about it at the end. */
export default function AdminOrderAlert({
  locale,
  order,
  alert,
  onResolve,
}: {
  locale: Locale;
  order: AdminOrderProgress;
  alert: AdminAlert;
  onResolve: () => void;
}) {
  const text = useTranslation("adminOrderDetails");
  const titles = useTranslation("adminFrame.alertsPage.titles");
  const scenario = useMockScenario();
  const t = text.alert;
  const { amount, headline, detail, steps } = adminOrderAlertMessage({ alert, order, text, locale });
  const titleId = `order-alert-${alert.id}`;

  return (
    <section
      aria-labelledby={titleId}
      className="focus-on-dark grid grid-cols-1 items-center gap-6 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4 lg:grid-cols-2 lg:gap-8"
    >
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-11 flex-none place-items-center rounded-full bg-error-brick">
            <CircleAlert className="size-6" aria-hidden="true" focusable="false" />
          </span>
          <h2 id={titleId} className="text-headline">{titles[alert.type]}</h2>
        </div>
        {amount && <p className="tnum font-heading text-[3rem] leading-none font-extrabold max-sm:text-[2.4rem]">{amount}</p>}
        <div className="flex flex-col gap-1">
          {headline && <p className="text-[1.15rem] font-bold">{headline}</p>}
          {detail && <p className="text-[0.98rem] text-ink-light">{detail}</p>}
          <p className="text-[0.92rem] text-ink-haze">
            <LocalTime iso={alert.created_at} locale={locale} kind="dateTime" />
          </p>
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-4 rounded-xl border border-ink-rule bg-ink-raised p-5 max-sm:p-4">
        <h3 className="text-[1.1rem] font-bold">{t.todo}</h3>
        {steps.length === 1 ? (
          <p className="text-[0.98rem] text-ink-light">{steps[0]}</p>
        ) : (
          <ol className="flex list-decimal flex-col gap-2.5 ps-6 text-[0.98rem] text-ink-light marker:font-bold marker:text-marigold">
            {steps.map((step, index) => (
              <li key={index} className="ps-1">{step}</li>
            ))}
          </ol>
        )}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <PillButton variant="accent" onClick={onResolve}>{t.resolve}</PillButton>
          <Link
            href={withScenario(routes.admin.alerts(locale), scenario)}
            className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-marigold"
          >
            {t.seeAll}
          </Link>
        </div>
      </div>
    </section>
  );
}
