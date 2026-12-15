"use client";

import { Ban, RotateCcw, User } from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* "Good to know" (build notes 20): what counts as a use of the coupon. */
export default function CouponFormGoodToKnow() {
  const t = useTranslation("couponForm.goodToKnow");
  const facts = [
    { key: "once", icon: User, text: t.once },
    { key: "unpaid", icon: RotateCcw, text: t.unpaid },
    { key: "cancelled", icon: Ban, text: t.cancelled },
  ];

  return (
    <section
      aria-labelledby="coupon-good-to-know"
      className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <h2 id="coupon-good-to-know" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
        {t.title}
      </h2>
      <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3 md:gap-6">
        {facts.map(({ key, icon: Icon, text }) => (
          <li key={key} className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="grid size-14 shrink-0 place-items-center rounded-full bg-awning-mist text-night-ink"
            >
              <Icon className="size-6" />
            </span>
            <p className="min-w-0 text-[0.96rem] leading-snug font-semibold text-night-ink">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
