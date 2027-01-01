import ResetDemoNote from "@/app/components/auth/forgot-password/ResetDemoNote";
import AuthSteps from "@/app/components/auth/shared/AuthSteps";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { demoEnabled } from "@/app/lib/global/serverEnv";

const STEP_KEYS = ["enter", "open", "set"] as const;

// The side column: how the reset works, in three steps, then the demo note
// while the demo is on.
export default function ResetSteps({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "auth").forgotPassword;
  const steps = STEP_KEYS.map((key) => ({ key, ...t.steps[key] }));

  return (
    <AuthSteps locale={locale} id="reset-steps-title" title={t.stepsTitle} steps={steps}>
      {demoEnabled() && <ResetDemoNote locale={locale} />}
    </AuthSteps>
  );
}
