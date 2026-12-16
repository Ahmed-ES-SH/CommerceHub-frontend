import VerifyEmailForm from "@/app/components/auth/verify-email/VerifyEmailForm";
import VerifySteps from "@/app/components/auth/verify-email/VerifySteps";
import type { Locale } from "@/app/lib/global/locales";

/*
  The verify-email body: the code card at the start, the three verification
  steps at the end (stacked under the card below 1080px), like the
  forgot-password page's two-column shape.
*/
export default function VerifyEmailPanel({ locale }: { locale: Locale }) {
  return (
    <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,32rem)_minmax(0,30rem)] lg:justify-between">
      <VerifyEmailForm />
      <VerifySteps locale={locale} />
    </div>
  );
}
