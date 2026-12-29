import Link from "next/link";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import type { AdminUserRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export default function AdminUserStoreCell({ locale, store }: { locale: Locale; store: AdminUserRow["store"] }) {
  if (!store) return null;

  return (
    <Link
      href={routes.admin.store(locale, store.id)}
      className="group inline-flex min-h-7 items-center gap-1.5 pointer-coarse:min-h-11"
    >
      <AdminStoreTile store={store} size={28} className="size-7 rounded-[6px]" />
      <span className="min-w-0 text-[0.85rem] leading-tight font-semibold text-awning-cobalt group-hover:underline wrap-anywhere">
        <bdi>{store.name}</bdi>
      </span>
    </Link>
  );
}
