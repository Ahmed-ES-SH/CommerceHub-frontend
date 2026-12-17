"use client";

import AuthSteps from "@/app/components/auth/shared/AuthSteps";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";

const STEP_KEYS = ["walk", "bags", "pay"] as const;

type RegisterShopperAsideProps = {
  /** Switches the account type to vendor; the radio it selects takes focus. */
  onSwitchToVendor: () => void;
};

/*
  The shopper's side column: what one account does on the street, in three
  steps, and one line for a visitor who came to open a store instead.
*/
export default function RegisterShopperAside({ onSwitchToVendor }: RegisterShopperAsideProps) {
  const locale = useLocale();
  const t = useTranslation("register");
  const steps = STEP_KEYS.map((key) => ({ key, ...t.shopperAside.steps[key] }));

  return (
    <AuthSteps locale={locale} id="register-shopper-title" title={t.shopperAside.title} steps={steps}>
      <p className="m-0 text-dusk-ink">
        {t.shopperAside.noteTitle}{" "}
        <button
          type="button"
          onClick={onSwitchToVendor}
          className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-awning-cobalt underline underline-offset-2 hover:text-awning-cobalt-deep"
        >
          {t.shopperAside.switchToVendor}
        </button>
      </p>
    </AuthSteps>
  );
}
