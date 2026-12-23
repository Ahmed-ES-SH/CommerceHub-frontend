import Link from "next/link";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import { sampleStoreHref } from "@/app/helpers/dashboard/sampleStoreHref";
import type { AdminPayoutStore } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";

/* A store's tile and name, which search the store list for it. */
export default function AdminPayoutStoreLink({
  locale,
  store,
  scenario,
  size = 44,
}: {
  locale: Locale;
  store: AdminPayoutStore;
  scenario: string;
  /** 32 for the desktop tables, 44 for cards and phone rows. */
  size?: 32 | 44;
}) {
  return (
    <Link
      href={sampleStoreHref(locale, store.slug, scenario)}
      className="inline-flex min-h-11 min-w-0 items-center gap-2.5 font-bold text-night-ink hover:text-awning-cobalt"
    >
      <AdminStoreTile
        store={store}
        size={size}
        className={size === 32 ? "size-8 flex-none" : "size-11 flex-none"}
      />
      <bdi className="min-w-0 wrap-break-word">{store.name}</bdi>
    </Link>
  );
}
