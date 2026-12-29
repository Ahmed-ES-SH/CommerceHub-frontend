import ListPagination from "@/app/components/global/ListPagination";
import { alertsHref } from "@/app/helpers/dashboard/adminAlertHref";
import type { AdminAlertsAddress } from "@/app/helpers/dashboard/adminAlertsAddress";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  address: AdminAlertsAddress;
  /** The page that was read: the last one when the address names a page past the end. */
  currentPage: number;
  lastPage: number;
};

export default function AlertsPager({ locale, address, currentPage, lastPage }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  return (
    <ListPagination
      className="mt-0"
      current={currentPage}
      last={lastPage}
      hrefFor={(page) => alertsHref(locale, { ...address, page })}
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
