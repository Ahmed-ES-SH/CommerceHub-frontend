"use client";

import AuthSteps from "@/app/components/auth/shared/AuthSteps";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";

const STEP_KEYS = ["walk", "bags", "pay"] as const;

/*
  The shopper's side column: what one account does on the street, in three
  steps, and a note about opening a store instead.
*/
export default function RegisterShopperAside() {
  const locale = useLocale();
  const t = useTranslation("register");
  const steps = STEP_KEYS.map((key) => ({ key, ...t.shopperAside.steps[key] }));

  return (
    <AuthSteps locale={locale} id="register-shopper-title" title={t.shopperAside.title} steps={steps}>
      <div className="rounded-well border-2 border-dashed border-kerb-line p-6">
        <h3 className="m-0 text-[1.05rem] font-semibold">{t.shopperAside.noteTitle}</h3>
        <p className="m-0 mt-2 text-[0.95rem] text-dusk-ink">{t.shopperAside.noteBody}</p>
      </div>
    </AuthSteps>
  );
}
