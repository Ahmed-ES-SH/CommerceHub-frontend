import AuthSteps from "@/app/components/auth/shared/AuthSteps";
import VerifyInboxNote from "@/app/components/auth/verify-email/VerifyInboxNote";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

const STEP_KEYS = ["open", "confirm", "start"] as const;

// The side column: what happens to the code, in three steps, then the inbox note.
export default function VerifySteps({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "auth").verifyEmail;
  const steps = STEP_KEYS.map((key) => ({ key, ...t.steps[key] }));

  return (
    <AuthSteps locale={locale} id="verify-steps-title" title={t.stepsTitle} steps={steps}>
      <VerifyInboxNote locale={locale} />
    </AuthSteps>
  );
}
