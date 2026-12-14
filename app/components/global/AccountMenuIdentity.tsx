"use client";

import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Me } from "@/app/lib/global/mockSession";

/*
  The block at the top of the account menu: who is signed in. Long names and
  addresses are cut with "…" after one line; the whole text stays in the
  page for screen readers.
*/
export default function AccountMenuIdentity({ me }: { me: Me }) {
  const t = useTranslation("common.account");

  return (
    <div className="flex flex-col gap-1 bg-awning-mist p-5">
      <p className="truncate text-[1.2rem] font-bold leading-tight text-night-ink">
        <bdi>{me.name}</bdi>
      </p>
      <p className="truncate text-[0.92rem] text-dusk-ink">
        <bdi dir="ltr">{me.email}</bdi>
      </p>
      {me.is_demo && (
        <p className="mt-1 text-[0.85rem] leading-snug text-dusk-ink">{t.demoLine}</p>
      )}
    </div>
  );
}
