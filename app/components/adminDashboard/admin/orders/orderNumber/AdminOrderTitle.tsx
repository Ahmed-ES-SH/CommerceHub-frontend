"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Ref } from "react";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* The way back and the order number: the one part that also stands while the order loads or fails. */
export default function AdminOrderTitle({
  locale,
  orderNumber,
  titleRef,
}: {
  locale: Locale;
  orderNumber: string;
  /** Takes the focus when the button that had it leaves the page. */
  titleRef?: Ref<HTMLHeadingElement>;
}) {
  const t = useTranslation("adminOrderDetails");
  const scenario = useMockScenario();

  return (
    <div className="flex flex-col gap-2">
      <Link
        href={withScenario(routes.admin.orders(locale), scenario)}
        className="inline-flex min-h-11 items-center gap-1.5 self-start text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
      >
        <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden="true" focusable="false" />
        {t.back}
      </Link>
      <h1 ref={titleRef} tabIndex={-1} className="text-display text-night-ink">
        {richMessage(t.title, { number: <bdi dir="ltr" className="tnum">{orderNumber}</bdi> })}
      </h1>
    </div>
  );
}
