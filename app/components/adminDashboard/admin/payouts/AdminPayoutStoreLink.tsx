import Link from "next/link";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import type { AdminPayoutStore } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* A store's tile and name, which open its details page. */
export default function AdminPayoutStoreLink({
  locale,
  store,
  size = 44,
}: {
  locale: Locale;
  store: AdminPayoutStore;
  /** 32 for the desktop tables, 44 for cards and phone rows. */
  size?: 32 | 44;
}) {
  return (
    <Link
      href={routes.admin.store(locale, store.id)}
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
