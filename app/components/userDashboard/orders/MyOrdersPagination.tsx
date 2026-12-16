import ListPagination from "@/app/components/global/ListPagination";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { myOrdersHref, type MyOrdersAddress } from "@/app/helpers/dashboard/myOrdersView";
import type { MyOrdersList } from "@/app/helpers/dashboard/getMyOrders";
import type { Locale } from "@/app/lib/global/locales";

type MyOrdersPaginationProps = {
  locale: Locale;
  meta: MyOrdersList["meta"];
  /** The filters and the review switch, kept in every page link. */
  address: MyOrdersAddress;
};

/* Build notes 18: "Showing 1 to 20 of 34" with Previous and Next. */
export default function MyOrdersPagination({ locale, meta, address }: MyOrdersPaginationProps) {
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
      hrefFor={(page) => myOrdersHref(locale, { ...address, page })}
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
