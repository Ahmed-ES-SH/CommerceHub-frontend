import ListPagination from "@/app/components/global/ListPagination";
import { alertsHref } from "@/app/helpers/dashboard/adminAlertHref";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  scenario: string;
  state: "open" | "resolved";
  type: AdminAlert["type"] | null;
  store: string | null;
  currentPage: number;
  lastPage: number;
};

export default function AlertsPager({ locale, scenario, state, type, store, currentPage, lastPage }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  return (
    <ListPagination
      className="mt-0"
      current={currentPage}
      last={lastPage}
      hrefFor={(page) => alertsHref(locale, { state, type, store, page }, scenario)}
      labels={{
        variant: "numbered",
        label: t.pagination,
        previous: t.previous,
        next: t.next,
        pageLabel: (page) => ({
          text: formatNumber(page, locale),
          ariaLabel: formatMessage(t.pageStatus, {
            page: formatNumber(page, locale),
            pages: formatNumber(lastPage, locale),
          }),
        }),
      }}
    />
  );
}
