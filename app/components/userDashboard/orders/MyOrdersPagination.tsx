import ListPagination from "@/app/components/global/ListPagination";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { MyOrdersList } from "@/app/helpers/dashboard/getMyOrders";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type MyOrdersPaginationProps = {
  locale: Locale;
  meta: MyOrdersList["meta"];
  /** The review switch, kept in the page links so the state stands. */
  scenario: string;
};

/* Build notes 18: "Showing 1 to 20 of 34" with Previous and Next. */
export default function MyOrdersPagination({ locale, meta, scenario }: MyOrdersPaginationProps) {
  const t = getTranslations(locale, "myOrders").pagination;
  const from = (meta.current_page - 1) * meta.per_page + 1;
  const to = Math.min(meta.current_page * meta.per_page, meta.total);

  const status = formatMessage(t.status, {
    from: formatNumber(from, locale),
    to: formatNumber(to, locale),
    total: formatNumber(meta.total, locale),
  });

  return (
    <ListPagination
      current={meta.current_page}
      last={meta.last_page}
      hrefFor={(page) => withScenario(routes.myOrders(locale, page), scenario)}
      labels={{
        variant: "compact",
        label: t.label,
        previous: t.previous,
        next: t.next,
        status,
      }}
    />
  );
}

function withScenario(path: string, scenario: string): string {
  if (scenario === "normal") return path;
  const separator = path.includes("?") ? "&" : "?";
  return `${path}${separator}mock=${encodeURIComponent(scenario)}`;
}
