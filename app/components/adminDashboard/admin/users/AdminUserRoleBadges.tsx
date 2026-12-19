import { KeyRound, ShoppingBag, Store } from "lucide-react";
import type { AdminUserListItem } from "@/app/helpers/dashboard/adminUsersView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const badgeClass =
  "inline-flex h-7 items-center gap-1.5 rounded-full border-[1.5px] border-night-ink bg-canvas-white px-2.5 text-[0.8rem] font-semibold whitespace-nowrap text-night-ink";

/* Everyone is a shopper; store owners add Seller and platform admins add Admin. */
export default function AdminUserRoleBadges({
  locale,
  user,
}: {
  locale: Locale;
  user: AdminUserListItem;
}) {
  const t = getTranslations(locale, "users").roles;
  const roles = [
    { id: "shopper", label: t.shopper, icon: ShoppingBag },
    ...(user.store ? [{ id: "seller", label: t.seller, icon: Store }] : []),
    ...(user.is_platform_admin ? [{ id: "admin", label: t.admin, icon: KeyRound }] : []),
  ];

  return (
    <ul className="flex flex-wrap items-center gap-2">
      {roles.map((role) => {
        const Icon = role.icon;
        return (
          <li key={role.id} className={badgeClass}>
            <Icon className="size-4 flex-none" aria-hidden="true" focusable="false" />
            <span>{role.label}</span>
          </li>
        );
      })}
    </ul>
  );
}
