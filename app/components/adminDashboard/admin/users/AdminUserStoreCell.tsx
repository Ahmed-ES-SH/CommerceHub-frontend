import Link from "next/link";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import { sampleStoreHref } from "@/app/helpers/dashboard/sampleStoreHref";
import type { AdminUserStore } from "@/app/helpers/dashboard/adminUsersView";
import type { Locale } from "@/app/lib/global/locales";

export default function AdminUserStoreCell({
  locale,
  store,
  scenario,
}: {
  locale: Locale;
  store: AdminUserStore | null;
  scenario: string;
}) {
  if (!store) return null;

  return (
    <Link
      href={sampleStoreHref(locale, store.slug, scenario)}
      className="group inline-flex min-h-7 items-center gap-1.5 pointer-coarse:min-h-11"
    >
      <AdminStoreTile store={store} size={28} className="size-7 rounded-[6px]" />
      <span className="min-w-0 text-[0.85rem] leading-tight font-semibold text-awning-cobalt group-hover:underline wrap-anywhere">
        <bdi>{store.name}</bdi>
      </span>
    </Link>
  );
}
