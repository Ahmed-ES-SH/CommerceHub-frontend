"use client";

import { ShoppingBag, Store, User } from "lucide-react";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { StoreRef } from "@/app/lib/global/catalogTypes";

/* "How coupons work" (build notes 20): the three rules that hold for every coupon. */
export default function VendorCouponRules({ store }: { store: StoreRef }) {
  const t = useTranslation("coupons.rules");
  const rules = [
    { key: "once", icon: User, title: t.once.title, text: t.once.text },
    { key: "items", icon: ShoppingBag, title: t.items.title, text: t.items.text },
    {
      key: "store",
      icon: Store,
      title: richMessage(t.store.title, { store: <bdi>{store.name}</bdi> }),
      text: t.store.text,
    },
  ];

  return (
    <section
      aria-labelledby="coupon-rules"
      className="flex min-w-0 flex-col gap-6 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <h2 id="coupon-rules" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
        {t.title}
      </h2>
      <ul className="m-0 flex list-none flex-col gap-5 p-0">
        {rules.map(({ key, icon: Icon, title, text }) => (
          <li key={key} className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="grid size-14 shrink-0 place-items-center rounded-full bg-awning-mist text-night-ink"
            >
              <Icon className="size-6" />
            </span>
            <div className="flex min-w-0 flex-col">
              <p className="text-[1.02rem] font-bold text-night-ink">{title}</p>
              <p className="text-[0.94rem] text-dusk-ink">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
