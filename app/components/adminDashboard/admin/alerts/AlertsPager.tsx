import ListPagination from "@/app/components/global/ListPagination";
import { alertsHref } from "@/app/helpers/dashboard/adminAlertHref";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  scenario: string;
  state: "open" | "resolved";
  currentPage: number;
  lastPage: number;
};

export default function AlertsPager({ locale, scenario, state, currentPage, lastPage }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  return (
    <ListPagination
      current={currentPage}
      last={lastPage}
      hrefFor={(page) => alertsHref(locale, { state, page }, scenario)}
      labels={{
        variant: "compact",
        label: t.pagination,
        previous: t.previous,
        next: t.next,
        status: formatMessage(t.pageStatus, {
          page: formatNumber(currentPage, locale),
          pages: formatNumber(lastPage, locale),
        }),
      }}
    />
  );
}
