import PillLink from "@/app/components/global/PillLink";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { myOrdersHref } from "@/app/helpers/dashboard/myOrdersView";
import type { Locale } from "@/app/lib/global/locales";

type MyOrdersNoMatchProps = {
  locale: Locale;
  /** The review switch, kept when the filters are cleared. */
  scenario: string;
};

/* The filters found nothing: say so plainly, with the way back to every order. */
export default function MyOrdersNoMatch({ locale, scenario }: MyOrdersNoMatchProps) {
  const t = getTranslations(locale, "myOrders").noMatch;

  return (
    <div className="flex flex-col items-start gap-4 rounded-2xl border-2 border-dashed border-kerb-line p-8 max-sm:p-5">
      <h2 className="font-heading text-[1.5rem] leading-tight font-extrabold text-night-ink">
        {t.title}
      </h2>
      <p className="text-dusk-ink">{t.body}</p>
      <PillLink href={myOrdersHref(locale, { scenario })} scroll={false} variant="line" className="min-h-11">
        {t.showAll}
      </PillLink>
    </div>
  );
}
