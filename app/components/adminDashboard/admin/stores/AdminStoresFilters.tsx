import { ChevronDown } from "lucide-react";
import Link from "next/link";
import Menu from "@/app/components/ui/Menu";
import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminStoreCounts } from "@/app/lib/dashboard/adminTypes";
import { localeDirection, type Locale } from "@/app/lib/global/locales";
import type { StoreStatus } from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

const FILTERS: (StoreStatus | null)[] = [null, "pending", "active", "suspended", "rejected"];

/*
  The status filter, with how many stores each choice holds. The choices are
  links, so a filter is an address that can be shared. On a phone the pills
  become one "Status" button that opens the same choices (build notes 11).
*/
export default function AdminStoresFilters({
  locale,
  status,
  q,
  counts,
  scenario,
}: {
  locale: Locale;
  status: StoreStatus | null;
  q: string;
  counts: AdminStoreCounts;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminStores").filters;
  const choices = FILTERS.map((filter) => {
    const id = filter ?? "all";
    return {
      id,
      label: t[id],
      count: formatNumber(counts[id], locale),
      href: storesHref(locale, { status: filter, q }, scenario),
      current: filter === status,
    };
  });
  const chosen = `${t.menu}: ${t[status ?? "all"]}`;

  return (
    <>
      <nav aria-label={t.label} className="-mx-1 hidden min-w-0 overflow-x-auto px-1 py-1 md:block">
        <ul className="flex w-max gap-2.5">
          {choices.map((choice) => (
            <li key={choice.id}>
              <Link
                href={choice.href}
                aria-current={choice.current ? "page" : undefined}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-full border-[1.5px] px-4 text-[0.92rem] font-semibold whitespace-nowrap transition-colors duration-150",
                  choice.current
                    ? "border-night-ink bg-night-ink text-canvas-white"
                    : "border-kerb-line text-night-ink hover:border-night-ink",
                )}
              >
                <span>{choice.label}</span>
                <span className="tnum">{choice.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="md:hidden">
        <Menu
          label={chosen}
          menuLabel={t.menuLabel}
          trigger={
            <>
              <span>{chosen}</span>
              <ChevronDown className="size-5 flex-none" aria-hidden="true" focusable="false" />
            </>
          }
          triggerClassName="inline-flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-full border-[1.5px] border-night-ink px-4 text-[0.95rem] font-semibold text-night-ink"
          rows={choices.map(({ id, label, count, href, current }) => ({
            id,
            href,
            current,
            label: (
              <>
                {label} <span className="tnum font-semibold text-dusk-ink">{count}</span>
              </>
            ),
          }))}
          dir={localeDirection(locale)}
        />
      </div>
    </>
  );
}
